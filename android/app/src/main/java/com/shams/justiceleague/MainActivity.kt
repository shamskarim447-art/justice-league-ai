package com.shams.justiceleague
import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader
import com.google.ai.edge.litertlm.Backend
import com.google.ai.edge.litertlm.Engine
import com.google.ai.edge.litertlm.EngineConfig
import com.google.ai.edge.litertlm.Message
import org.json.JSONObject
import java.io.File
import java.util.concurrent.Executors

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private var webViewReady = false
    private lateinit var assetLoader: WebViewAssetLoader
    private val worker = Executors.newSingleThreadExecutor()
    private var engine: Engine? = null
    @Volatile private var engineInitializing = false
    private val modelFile get() = File(filesDir, "gemma3-1b-it-int4.litertlm")
    private val modelUrl = "https://huggingface.co/litert-community/Gemma3-1B-IT"
    private var pendingBackupJson: String? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        assetLoader = WebViewAssetLoader.Builder().addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        webView = WebView(this)
        webViewReady = true
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = false
        webView.settings.allowContentAccess = false
        webView.settings.allowFileAccessFromFileURLs = false
        webView.settings.allowUniversalAccessFromFileURLs = false
        webView.settings.mixedContentMode = android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) webView.settings.safeBrowsingEnabled = true
        webView.addJavascriptInterface(LocalAI(), "LocalAI")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) = assetLoader.shouldInterceptRequest(request.url)
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val uri = request.url
                return !"appassets.androidplatform.net".equals(uri.host) || !"https".equals(uri.scheme, ignoreCase = true)
            }
        }
        webView.webChromeClient = WebChromeClient()
        setContentView(webView)
        webView.loadUrl("https://appassets.androidplatform.net/assets/index.html")
    }
    private fun js(script: String) = runOnUiThread { webView.evaluateJavascript(script, null) }
    private fun sendResult(requestId: String, ok: Boolean, value: String) = js("window.onNativeAIResult && window.onNativeAIResult(${JSONObject.quote(requestId)}, ${ok}, ${JSONObject.quote(value)})")
    private fun sendStatus(value: String) = js("window.onNativeAIStatus && window.onNativeAIStatus(${JSONObject.quote(value)})")
    private fun ensureEngineLoaded() {
        if (engine != null) return
        if (!modelFile.exists() || modelFile.length() < 100_000_000L) throw IllegalStateException("Gemma model file is missing or incomplete.")
        sendStatus("Loading Gemma engine…")
        val candidate = Engine(EngineConfig(modelPath = modelFile.absolutePath, backend = Backend.CPU(), maxNumTokens = 2048, cacheDir = cacheDir.absolutePath))
        try {
            candidate.initialize()
            engine = candidate
        } catch (t: Throwable) {
            try { candidate.close() } catch (_: Throwable) { }
            throw t
        }
    }
    private fun initializeEngineAsync() {
        synchronized(this) {
            if (engine != null) {
                js("window.onNativeAIReady && window.onNativeAIReady(true, 'Local AI ready · Offline')")
                return
            }
            if (engineInitializing) return
            engineInitializing = true
        }
        worker.execute {
            try {
                if (!modelFile.exists() || modelFile.length() < 100_000_000L) throw IllegalStateException("Gemma model file is missing or incomplete.")
                sendStatus("Initializing Gemma engine…")
                ensureEngineLoaded()
                sendStatus("Local AI ready · Offline")
                js("window.onNativeAIReady && window.onNativeAIReady(true, 'Local AI ready · Offline')")
            } catch (t: Throwable) {
                val message = t.message ?: "Gemma engine initialization failed."
                sendStatus("Model installed · Initialization failed")
                js("window.onNativeAIReady && window.onNativeAIReady(false, ${JSONObject.quote(message)})")
            } finally {
                synchronized(this) { engineInitializing = false }
            }
        }
    }

    inner class LocalAI {
        @JavascriptInterface fun initialize() { initializeEngineAsync() }
        @JavascriptInterface fun hasModel(): Boolean = modelFile.exists() && modelFile.length() > 100_000_000L
        @JavascriptInterface fun chooseModel() {
            runOnUiThread {
                val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply { addCategory(Intent.CATEGORY_OPENABLE); type = "*/*" }
                startActivityForResult(intent, 4317)
            }
        }
        @JavascriptInterface fun openModelPage() = runOnUiThread { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(modelUrl))) }
        @JavascriptInterface fun saveBackup(json: String) {
            runOnUiThread {
                pendingBackupJson = json
                val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "application/json"
                    putExtra(Intent.EXTRA_TITLE, "justice-league-private-backup.json")
                }
                startActivityForResult(intent, 4318)
            }
        }
        @JavascriptInterface fun generate(payload: String) {
            worker.execute {
                var requestId = ""
                try {
                    val root = JSONObject(payload)
                    requestId = root.optString("request_id", "")
                    if (!hasModel()) throw IllegalStateException("Install the Gemma model first in Settings.")
                    ensureEngineLoaded()
                    val messages = root.optJSONArray("messages") ?: throw IllegalArgumentException("No conversation was provided.")
                    val maxOutputTokens = root.optInt("max_tokens", 560).coerceIn(32, 640)
                    val prompt = buildString {
                        append("You are the Justice League multi-role story AI. Follow ALL system instructions, complete character archive, saved story memories, and recent conversation history below as authoritative continuity. Never write the user character's dialogue, actions, thoughts, feelings, or decisions. Write immersive, substantial novel-style continuations, normally 3–5 developed paragraphs and roughly 250–400 words when the scene warrants it. Use vivid but purposeful sensory detail, natural dialogue, subtext, distinct character voices, meaningful choices, cause-and-effect, and forward-moving developments. Vary pacing and avoid repetition, filler, generic exposition, and rushed resolutions. Build suspense gradually and end with a compelling natural development. STYLE: narration/actions in single asterisks, spoken dialogue in double quotation marks, blended naturally; never use double-asterisk narration, labels, rigid templates, or separate stage directions. Thoughts in single quotes are rare. Respond only as the assistant.\n\n")
                        for (i in 0 until messages.length()) {
                            val item = messages.getJSONObject(i)
                            append(item.optString("role", "user").uppercase()).append(":\n")
                            append(item.optString("content")).append("\n\n")
                        }
                        append("ASSISTANT:")
                    }
                    if (prompt.length > 9000) throw IllegalArgumentException("The story context is too large for Gemma. Shorten the recent conversation or reduce saved context, then try again.")
                    sendStatus("Thinking offline…")
                    val reply = engine!!.createConversation().use { it.sendMessage(Message.of(prompt), maxOutputToken = maxOutputTokens).toString() }
                    sendResult(requestId, true, reply)
                    sendStatus("Local AI ready · Offline")
                } catch (t: Throwable) {
                    sendResult(requestId, false, t.message ?: "Local AI failed.")
                    sendStatus(if (hasModel()) "Local AI not loaded" else "Model not installed")
                }
            }
        }
    }

    @Deprecated("Deprecated in Android")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == 4318) {
            val json = pendingBackupJson
            pendingBackupJson = null
            if (resultCode != RESULT_OK || data?.data == null || json == null) {
                js("window.onNativeBackupSaved && window.onNativeBackupSaved(false, 'Backup export cancelled.')")
                return
            }
            worker.execute {
                try {
                    contentResolver.openOutputStream(data.data!!, "wt").use { output ->
                        requireNotNull(output) { "Could not create the backup file." }
                        output.write(json.toByteArray(Charsets.UTF_8))
                        output.flush()
                    }
                    js("window.onNativeBackupSaved && window.onNativeBackupSaved(true, 'Backup saved successfully.')")
                } catch (t: Throwable) {
                    js("window.onNativeBackupSaved && window.onNativeBackupSaved(false, ${JSONObject.quote(t.message ?: "Backup export failed.")})")
                }
            }
            return
        }
        if (requestCode == 4317 && resultCode == RESULT_OK) {
            val uri = data?.data ?: return
            worker.execute {
                try {
                    contentResolver.openInputStream(uri).use { input ->
                        requireNotNull(input) { "Could not open the selected model file." }
                        modelFile.outputStream().use { output -> input.copyTo(output) }
                    }
                    if (!modelFile.exists() || modelFile.length() < 100_000_000L) throw IllegalArgumentException("That file is too small to be the Gemma 3 1B model.")
                    engine?.close(); engine = null
                    js("window.onNativeAIImportResult && window.onNativeAIImportResult(true, 'Gemma model imported. Initializing engine…')")
                    initializeEngineAsync()
                } catch (t: Throwable) {
                    modelFile.delete()
                    js("window.onNativeAIImportResult && window.onNativeAIImportResult(false, ${JSONObject.quote(t.message ?: "Import failed")})")
                }
            }
        }
    }
    override fun onDestroy() {
        worker.execute { try { engine?.close() } catch (_: Throwable) { } }
        worker.shutdown()
        webView.destroy()
        super.onDestroy()
    }
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() { if (webViewReady && webView.canGoBack()) webView.goBack() else super.onBackPressed() }
}

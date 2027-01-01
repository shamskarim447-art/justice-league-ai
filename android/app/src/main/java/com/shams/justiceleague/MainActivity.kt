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
    private val modelFile get() = File(filesDir, "gemma-4-E2B-it.litertlm")
    private val modelUrl = "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm?download=true"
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
        if (!modelFile.exists() || modelFile.length() < 2_000_000_000L) throw IllegalStateException("Gemma 4 E2B model file is missing or incomplete.")
        sendStatus("Loading Gemma engine…")
        val candidate = Engine(EngineConfig(modelPath = modelFile.absolutePath, backend = Backend.CPU(), maxNumTokens = 4096, cacheDir = cacheDir.absolutePath))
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
                if (!modelFile.exists() || modelFile.length() < 2_000_000_000L) throw IllegalStateException("Gemma model file is missing or incomplete.")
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
        @JavascriptInterface fun hasModel(): Boolean = modelFile.exists() && modelFile.length() > 2_000_000_000L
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
        @JavascriptInterface fun chooseBackup() {
            runOnUiThread {
                val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "application/json"
                }
                startActivityForResult(intent, 4319)
            }
        }
        @JavascriptInterface fun generate(payload: String) {
            worker.execute {
                var requestId = ""
                try {
                    val root = JSONObject(payload)
                    requestId = root.optString("request_id", "")
                    if (!hasModel()) throw IllegalStateException("Import the Gemma 4 E2B model first in Settings.")
                    ensureEngineLoaded()
                    val messages = root.optJSONArray("messages") ?: throw IllegalArgumentException("No conversation was provided.")
                    val maxOutputTokens = root.optInt("max_tokens", 560).coerceIn(64, 640)
                    val prompt = buildString {
                        append("STRICT CANON: This is the user's established alternate DC / Justice League reality, not a new universe. Never invent an unrelated planet, republic, tower, faction, or setting. Continue the latest established scene using the provided canon. Batwoman is Shams and is controlled ONLY by the user: never write her actions, dialogue, thoughts, feelings, decisions, or address her as you; never assign her a role or assume she is present. If unsure of a detail, do not invent a major fact. Keep character knowledge, location, motives, and cause-and-effect consistent. STRICT FORMAT: every narration/action/event sentence MUST be wrapped in double asterisks **like this**; spoken dialogue in double quotation marks. Thoughts may use single quotes, side notes parentheses, scene transitions square brackets. Never use single asterisks for narration or leave narration unformatted. No labels, recaps, meta text, repeated sentences, or repeated phrases. Develop one coherent beat with natural dialogue and a meaningful change. Respond only as the assistant.\\n\\n")
                        for (i in 0 until messages.length()) {
                            val item = messages.getJSONObject(i)
                            append(item.optString("role", "user").uppercase()).append(":\n")
                            append(item.optString("content")).append("\n\n")
                        }
                        append("ASSISTANT:")
                    }
                    if (prompt.length > 15000) throw IllegalArgumentException("The story context is too large for Gemma 4. Shorten the recent conversation or reduce saved context, then try again.")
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
        if (requestCode == 4319 && resultCode == RESULT_OK) {
            val uri = data?.data ?: return
            worker.execute {
                try {
                    val json = contentResolver.openInputStream(uri).use { input ->
                        requireNotNull(input) { "Could not open the selected backup file." }
                        input.readBytes().toString(Charsets.UTF_8)
                    }
                    js("window.onNativeBackupImport && window.onNativeBackupImport(${JSONObject.quote(json)})")
                } catch (t: Throwable) {
                    js("window.onNativeBackupImportError && window.onNativeBackupImportError(${JSONObject.quote(t.message ?: "Could not read the backup file.")})")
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
                    if (!modelFile.exists() || modelFile.length() < 2_000_000_000L) throw IllegalArgumentException("That file is too small to be Gemma 4 E2B. Import the CPU file gemma-4-E2B-it.litertlm (about 2.48 GB), not the GPU variant.")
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

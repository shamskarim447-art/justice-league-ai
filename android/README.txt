JUSTICE LEAGUE — ANDROID APP

This Android Studio project wraps the existing Justice League web app in a native Android WebView shell. The web app files are bundled in app/src/main/assets so the interface opens locally. AI replies still require internet access and an API provider configured in the app's Settings.

BUILD AN APK
1. Open the GitHub repository.
2. Select Actions.
3. Choose "Build Justice League Android APK".
4. Tap "Run workflow" and confirm.
5. Wait for the workflow to finish successfully.
6. Open the completed run and download the "Justice-League-debug-APK" artifact.
7. Extract the downloaded artifact ZIP and install app-debug.apk on Android.

The workflow creates a debug APK for personal testing. It is not a Play Store release build and is not signed with a private release key.

PRIVACY
The app stores chats, character profiles, memories and the configured API key in WebView local storage on this device. API requests go directly to the provider configured by the user. Do not share the device or API key. Export a backup before uninstalling or clearing app data.

The app does not contain an AI model or API credits. An OpenAI-compatible API key and model name are required in Settings. ChatGPT subscriptions do not include API API credits.

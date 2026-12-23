JUSTICE LEAGUE — PRIVATE UNIVERSE (Android-first PWA)

WHAT THIS IS
A private, installable web app designed for Android. It provides one multi-role Justice League chat, editable character profiles, editable persistent story memories, automatic memory suggestions (review/approve/edit/reject), and JSON backup/restore.

IMPORTANT LIMITATION
This is a working app shell, local storage, memory editor, character editor, and API client. It does NOT include a hosted AI model or an API key. You must connect an OpenAI-compatible chat-completions API in Settings. A ChatGPT subscription does not include API credits. API providers may charge separately.

PRIVACY
Chats, memories, character profiles, and the API key are stored in browser localStorage on this device. Chat prompts and replies are sent to the API provider you configure. This build has no developer server and no account system. Do not use it on a shared device. Export backups regularly. Clearing browser data may erase app data.

ANDROID INSTALL
1. Host the contents of this folder on an HTTPS static hosting service (for example, a private static site you control). PWA installation requires HTTPS or localhost.
2. Open the hosted address in Chrome on Android.
3. Open Chrome's ⋮ menu and choose "Install app" or "Add to Home screen".
4. Launch it from the new home-screen icon.
5. Open Settings inside the app and enter your provider's API base URL, API key, and model name.
6. Save, then use Test.

LOCAL PREVIEW
You can open index.html in a desktop browser for a basic preview, but service-worker installation requires HTTPS/localhost.

NOT A NATIVE APK
This deliverable is an installable PWA, not a signed APK. The current build environment does not include Android SDK/Gradle to compile a native APK. The PWA behaves like an app when installed from Chrome.

MEMORY
Automatic memory extraction makes suggestions after each response. It does not silently save them: approve, edit, or reject. The Memory tab lets you add, edit, pin, and delete facts. Export/import backups from Settings or the top-right download icon.

EDITABLE STARTER NAMES
Eleanor Whitmore, Lorenzo Bellini, Étienne Moreau, Alexandros Nikolaidis, and J'onn Veyr are starter names proposed for this universe. Change them in Characters if you prefer.

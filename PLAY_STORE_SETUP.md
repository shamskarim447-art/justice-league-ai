# Google Play release setup — Justice League

## Current project state
- Android application ID: `com.shams.justiceleague` (must remain unchanged after first publication).
- Version: 1.0.0 (versionCode 1).
- Target SDK: 35.
- The app is a WebView wrapper around the existing bundled web app.
- The release workflow builds a signed Android App Bundle (AAB). It does not publish automatically.

## Before building
1. Create a Google Play Console developer account and complete Google's identity/account verification and required agreements.
2. Confirm you have the legal right to distribute all names, characters, artwork, logos and other DC/Justice League intellectual property used in the app. Do not submit the app publicly without the necessary permissions. A private app for personal use is a different use case, but public distribution still needs rights clearance.
3. Create an upload keystore on a computer you control. Keep the keystore and passwords private and backed up securely. Never commit them to GitHub or send them in chat.
4. In GitHub, open Settings → Secrets and variables → Actions → New repository secret. Add:
   - `PLAY_UPLOAD_KEYSTORE_BASE64`: base64 encoding of the keystore file.
   - `PLAY_UPLOAD_STORE_PASSWORD`: keystore password.
   - `PLAY_UPLOAD_KEY_ALIAS`: key alias.
   - `PLAY_UPLOAD_KEY_PASSWORD`: key password.
5. Open Actions → Build Play Store Bundle → Run workflow. A successful run uploads `Justice-League-Play-AAB`.

## Upload to Google Play
1. In Play Console, create the app and use the exact package name `com.shams.justiceleague`.
2. Complete the app access, ads, target audience, content rating, data safety, privacy policy, and store listing declarations accurately.
3. Add the generated AAB to an internal testing release first. Follow any testing requirements Play Console shows for your account.
4. Resolve all Play Console review warnings before requesting wider release.

## Privacy policy
The repository's GitHub Pages site can host `privacy.html` at:
https://shamskarim447-art.github.io/justice-league-ai/privacy.html

Check that this exact page opens publicly before entering it in Play Console. Review the policy against the final app behavior and update the contact details before submission.

## Important
- The app currently requires the user to configure a compatible AI API provider. It does not include its own model or API credits.
- Never put signing credentials, API keys, or private user data in source files or public GitHub commits.
- An AAB build is not a Play Store approval. Google performs its own policy and app review.
- Public use of DC/Justice League intellectual property may be rejected or lead to legal complaints without authorization.

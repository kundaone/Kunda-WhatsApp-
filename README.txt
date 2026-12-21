KundaOne PWA package

Files:
- index.html: original uploaded KundaOne customer app with PWA metadata and service-worker registration added.
- manifest.json: installable app metadata.
- sw.js: conservative app-shell service worker.
- icons/: generated KundaOne app icons.

Deploy:
1. Upload the contents of this folder to the same HTTPS website root where the customer app is hosted.
2. Ensure index.html, manifest.json, sw.js and icons/ are in the same directory structure.
3. Open the HTTPS site in Android Chrome.
4. Use Chrome menu > Install app (or Add to Home screen).

Important:
- This is an installable PWA, not a Flutter APK.
- Firebase/API/payment requests are not cached by the service worker.
- Existing Firebase configuration and app code are preserved from the uploaded HTML.
- The online payment path in the supplied HTML is currently guarded/disabled pending server-side verification; this package does not change that logic.

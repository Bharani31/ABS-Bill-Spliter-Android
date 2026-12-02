# Android wrapper and sharing

## Loading the app

`MainActivity` creates a WebView and serves packaged assets through AndroidX `WebViewAssetLoader` at the secure app-assets origin. The original web app is bundled under `web/`; the Android Gradle `preBuild` task syncs the app HTML, manifest, service worker, and icons into `android/app/src/main/assets/www/`. This keeps app-shell loading independent of a hosted website and preserves the web app's origin-based local storage.

JavaScript and DOM storage are enabled for the supplied application. File access is disabled; content-URI access is enabled for image selection. The app uses Android's system file picker for gallery images and `ACTION_IMAGE_CAPTURE` plus a scoped `FileProvider` cache URI for the camera button.

## Native bill sharing

The web app draws a PNG bill summary and builds the accompanying text from the saved bill. In a regular browser it uses file sharing when available, then falls back to downloading the PNG.

Inside the APK, the `AndroidShare` JavaScript bridge receives the image bytes and summary text. The Android activity writes the PNG to its private cache, exposes it with a read-only `FileProvider` URI, and opens `Intent.ACTION_SEND` in Android's chooser. The recipient app receives an `image/png` attachment and the text summary. The app does not upload the image to a bill-sharing server.

The `FileProvider` is non-exported and grants temporary read access only to apps selected in the system share flow. The share bridge is intentionally limited to creating this share intent; it does not expose bill storage or arbitrary file paths to JavaScript.

## Web-versus-APK behavior

| Capability | Browser source | APK wrapper |
| --- | --- | --- |
| App shell | Hosted or local web origin | Packaged APK assets |
| Camera/gallery | Browser file input | Native camera intent and Android document picker |
| Bill-summary share | Web Share API or downloaded PNG fallback | Native Android share chooser with PNG and text |
| Bill data | Origin-scoped browser storage | Origin-scoped WebView storage on the device |
| OCR engine | Downloaded from jsDelivr | Still downloaded from jsDelivr |


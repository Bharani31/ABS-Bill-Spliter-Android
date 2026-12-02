# Data and privacy

## Local bill data

The app has no account, application backend, or bill-sync service. Participant names, bills, payment entries, settlements, and preferences are stored in the app's WebView origin using the supplied IndexedDB/localStorage implementation. Data remains on that device and app installation. Clearing app storage or uninstalling the APK can remove it; this repository does not add cloud backup or cross-device recovery.

Receipt photos are selected for a scan and preview. The source app does not save the original receipt photo as a bill attachment; saved bill summaries contain parsed bill data. Camera captures used by the Android wrapper are placed in its private cache for the scan and may be cleared by Android.

## OCR network dependency

The supplied V6.9.2 source loads Tesseract.js from jsDelivr and obtains the English OCR data at runtime. Internet access is therefore required for OCR initialization. The OCR logic processes the selected image in the app. Other app assets and local bill calculations do not require the OCR service to be available.

## Share behavior

When the user explicitly taps **Share bill summary**, the app passes the generated PNG and summary text to Android's chooser. The user selects the destination app or cancels. The temporary share image is stored in the app's private cache and shared with a temporary read grant through `FileProvider`.

## Permissions

- `INTERNET` supports the existing CDN-loaded OCR runtime and language data.
- Gallery access uses Android's document picker; the app does not request broad photo-library access.
- Camera capture is delegated to an installed camera app with a temporary scoped URI; the wrapper does not request direct camera permission.


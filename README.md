# ABS Bill Spliter for Android

ABS Bill Spliter is a mobile-first shared-expense app with a native Android WebView shell. This repository packages the supplied **V6.9.2 stable web app** with the Android share fix and the brighter Android theme requested for the APK.

The web app remains the source of truth for receipt parsing, bill calculations, participant allocations, themes, dashboards, and local data. The Android shell supplies local asset loading, camera/gallery selection, and the Android system share chooser.

## Features

- Scan a receipt with the camera or choose an image from the gallery.
- Review OCR suggestions and edit products, quantities, prices, tax fields, and participant shares.
- Split bills across participants and reconcile displayed shares with paise rounding.
- View saved bills, payments, settlements, categories, and spending dashboards.
- Keep bills and participant settings on the device using the app's local browser storage.
- Share a generated bill-summary image and text through Android's share chooser.
- Use the dark or light theme; this build adds indigo, aqua, lime, and warm color accents.
- Load the app shell from APK assets so the app UI and saved local data work without hosting a website.

## Repository layout

```text
web/                         Canonical web app source and approved logo assets
android/                     Android Studio / Gradle WebView project
  app/src/main/java/         WebView activity, camera/gallery handling, share bridge
  app/src/main/res/          Android launcher icon and FileProvider paths
  app/src/main/assets/www/   Synced web assets used by the APK
tests/                       Supplied web-app test scripts and receipt fixtures
docs/                        Build, architecture, privacy, and troubleshooting guides
```

`web/` is canonical. The Android Gradle `preBuild` task syncs the HTML, service worker, manifest, and icons from `web/` into the APK assets directory. Edit the canonical files under `web/` and rebuild; avoid making separate app-logic edits only in the generated Android asset copy.

## Build the debug APK

See [Build and install](docs/build-and-install.md) for prerequisites and detailed steps. On Windows, from the `android` directory:

```powershell
.\gradlew.bat assembleDebug
```

The APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

The current Android package is `com.absbillspliter.app`, with version name `6.9.2-sharefix` and version code `693`. Debug builds are signed with the local Android debug key for local installation. A release build needs a separately configured release signing key.

## OCR and offline behavior

The app interface, calculations, local storage, and bundled resources are loaded from the APK. **Receipt OCR still needs internet access** because the supplied V6.9.2 source loads Tesseract.js and its English recognition data from jsDelivr. The receipt image itself is processed in the app; the project has no bill-sync server or account service. Manual bill entry and saved local data do not require OCR.

Read [Data and privacy](docs/data-and-privacy.md) for storage and image-handling details.

## Source history and validation

The historical V6.9.2 logo-fix and web-test notes supplied with the source ZIP are kept in [`docs/history/`](docs/history/). They describe that web-source baseline; they do not claim that every feature in this Android wrapper has been tested on a physical device. See [Android wrapper and sharing](docs/android-wrapper.md) for the wrapper boundary and [Troubleshooting](docs/troubleshooting.md) for common build and runtime issues.

## License

No license file was supplied with the source project, so this repository does not grant an open-source license. The repository owner should add the intended license before accepting outside contributions or permitting redistribution.

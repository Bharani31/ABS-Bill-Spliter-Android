# Troubleshooting

## Gradle cannot find Java

Install Android Studio or another JDK 17+ and set `JAVA_HOME` to its installation directory. On Windows, Android Studio commonly includes a JBR under `C:\Program Files\Android\Android Studio\jbr`.

## SDK platform or build tools are missing

Open Android Studio's SDK Manager and install Android SDK Platform 37 and Android SDK Build-Tools 36.0.0. Check that `ANDROID_HOME` or `ANDROID_SDK_ROOT` points to the same SDK location.

## First build cannot download Gradle or dependencies

The Gradle wrapper downloads the pinned distribution on first use; Gradle then resolves the Android Gradle Plugin and AndroidX dependencies. Check network access to the Gradle distribution service, Google's Maven repository, and Maven Central, then rerun `assembleDebug`.

## OCR is unavailable

The app shell and manual entry still work locally. Receipt OCR needs internet access to retrieve Tesseract.js and English language data from jsDelivr. Check the device connection and try again.

## The bill share chooser does not open

Use the latest `6.9.2-sharefix` APK. In the bill detail screen, tap **Share bill summary** and choose an installed target app from Android's chooser. If no compatible target is installed, Android may show fewer choices. The older APK build downloaded the summary PNG instead of opening the native chooser.

## Bill data disappeared

Bill data is stored locally in WebView storage. Clearing the app's storage, clearing app data, or uninstalling can remove it. The current app does not include cloud sync or an export/restore workflow.


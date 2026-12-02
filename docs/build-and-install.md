# Build and install

## Requirements

- Windows, macOS, or Linux with a JDK 17 or newer. Android Studio's bundled JBR is suitable.
- Android SDK Platform 37 and SDK Build Tools 36.0.0, matching this project's compile configuration.
- Network access on the first build so Gradle can download the pinned Gradle distribution and Maven dependencies.

The Gradle wrapper is pinned to Gradle 9.4.1. The Android Gradle Plugin is pinned to 9.2.1. Android SDK location can be set with `ANDROID_HOME` or `ANDROID_SDK_ROOT`; the build also recognizes Android Studio's normal SDK configuration.

## Windows build

Open PowerShell in `android/` and set the JDK and SDK paths if they are not already configured:

```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
```

Build the debug APK:

```powershell
.\gradlew.bat assembleDebug
```

The canonical web files are synced automatically before the Android build. Output:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## macOS and Linux build

The repository includes the standard Gradle wrapper JAR and Windows launcher. To build on macOS or Linux, add the standard Gradle wrapper shell launcher at `android/gradlew` (or generate it with a local Gradle installation), then run:

```sh
cd android
./gradlew assembleDebug
```

The Android project itself is platform independent; Android Studio can also open the `android/` directory directly.

## Install on a connected Android device

Enable USB debugging, connect the device, and verify it appears in `adb devices`. Then run:

```powershell
adb install -r .\app\build\outputs\apk\debug\app-debug.apk
```

Or copy the APK to the device and open it to install. Android may ask you to allow installation from that file manager. Device installation and runtime checks are separate from a successful Gradle build.

## Release signing

`assembleDebug` creates a debug-signed APK for development and direct local installation. Do not publish it as a store release. Configure a private release keystore and signing properties outside version control before producing a distributable release APK. Never commit the keystore or passwords.


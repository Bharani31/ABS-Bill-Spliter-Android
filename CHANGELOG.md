# Changelog

## 6.9.2-sharefix — Android package update

- Retains the supplied V6.9.2 web app as the baseline for calculations and OCR parsing.
- Uses a native Android share bridge so **Share bill summary** opens the Android chooser with the PNG and bill text attached.
- Routes dashboard image sharing through the same native chooser; browsers without native sharing keep the PNG download fallback.
- Refreshes dark and light theme colors with brighter indigo, aqua, lime, pink, and warm accents.
- Adds an Android Gradle asset-sync task so `web/` stays the canonical app source.
- Increments Android `versionCode` to 693 so the debug APK can update the previous 6.9.2 package where the same debug signing key is used.

## V6.9.2 baseline

- Approved ABS logo embedded in the app header.
- Existing bill-splitting, OCR, local storage, themes, dashboard, and service-worker behavior retained from the supplied source archive.


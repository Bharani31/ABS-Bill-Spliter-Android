# Contributing

This project preserves the supplied V6.9.2 web-app behavior while packaging it for Android. Keep changes focused and avoid changing OCR parsing or bill arithmetic as part of unrelated UI or packaging work.

## Source of truth

- Edit web UI, OCR, calculations, local data, and themes in `web/`.
- Edit Android lifecycle, asset loading, native camera/gallery, and share-sheet behavior under `android/app/src/main/`.
- The Android build syncs the canonical `web/` files into `android/app/src/main/assets/www/` before compiling.
- Keep `docs/` accurate when changing build prerequisites, data handling, or platform behavior.

## Before proposing a change

1. Describe the behavior the change is intended to improve.
2. Keep unrelated OCR and calculation behavior untouched.
3. Build the debug APK with the Gradle wrapper.
4. Run relevant supplied test scripts when changing web parsing or calculation code.
5. Distinguish build/package validation from camera, share-sheet, or other device testing.

Do not commit local keystores, signing passwords, user bills, receipts, or generated Gradle caches. The project currently has no license file; ask the repository owner to choose a license before accepting outside contributions.

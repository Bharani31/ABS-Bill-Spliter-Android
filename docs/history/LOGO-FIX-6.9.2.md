# V6.9.2 — Android content-URI logo fix
- Embedded the approved ABS 192px logo directly in the app header as a PNG data URI.
- This avoids relative-path resolution failures when Android opens the extracted HTML through a `content://` URI.
- The same embedded header logo is used regardless of light/dark theme.
- PWA launcher icons and manifest references remain unchanged.

## Validation
- Confirmed the embedded image data decodes byte-for-byte to `icons/icon-192.png`.
- JavaScript syntax and regression tests: see build validation report.
- Android device rendering and launcher-icon refresh are not verified in this environment.

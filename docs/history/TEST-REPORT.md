# ABS Bill Spliter V6.1.6 — D-Mart receipt regression report

## Source and scope
- Built from the V6.1.5 package, which itself was based on V6.1.4.
- Preserved the existing interface, participant selection, product editing, bill history and local storage.
- No V7 code branch or UI redesign.

## Actual uploaded receipt validation
- Used the exact receipt photo supplied in this conversation.
- Ran full-frame OCR at the app's 2× preprocessing scale with normal and contrast variants and page segmentation modes 3, 4 and 6.
- Candidate row counts: 18, 18, 17, 18, 18, 18. The selector chose the complete 18-row pass that matched the printed count and total.
- Parsed product rows: 18 (not 28).
- Receipt quantity: 24 (the 3.536 kg rice row counts as one receipt item).
- Product quantities and unit rates checked against all 18 printed rows.
- Product line total: ₹2,837.39.
- Printed invoice total: ₹2,837.39.
- Difference: ₹0.00.
- Synthetic unmatched-balance rows: 0.

## Regression checks
- Node test: PASS.
- JavaScript syntax check: PASS.
- Duplicate-row assertion: PASS (exactly 18 final rows).
- Quantity and unit-rate assertions for all 18 receipt products: PASS.
- Total reconciliation assertion: PASS (₹2,837.39).

## Verification boundary
- The OCR text was generated locally from the exact uploaded receipt image using the same image scale and preprocessing transforms as the app.
- This does not verify the actual Tesseract.js run on the user's Android Chrome camera/gallery flow. The user should scan the same receipt on-device to complete that final integration check.
- OCR still requires internet to load Tesseract.js and its English language data.


## V6.2 development verification
- Corrected the V6.1.6 regression test to locate `index.html` relative to the test file instead of a machine-specific absolute path.
- Executed `node tests/test_v6.1.6.js` successfully after the path correction.
- Verified six included OCR text fixtures: candidate counts 18, 18, 17, 18, 18, 18; selected output contains 18 expected products, total quantity 24, and ₹2,837.39. All 18 expected product quantity/rate checks passed.
- JavaScript syntax check passed for the application script.
- Settings/participant flows have not yet been exercised in a real browser or Android device.
- OCR remains online-dependent in this build; no claim of offline OCR or phone-camera validation is made.

## V6.3 local data foundation verification
- Added versioned IndexedDB schema with `bills`, `participants`, `receipts`, and `metadata` stores.
- Added first-launch migration from the existing V6.2 localStorage bill and participant keys when the IndexedDB bill store is empty.
- Added bill schema normalisation for future category, payer, payment and receipt-photo references while retaining existing item and invoice fields.
- Added IndexedDB persistence for bill and participant changes, with localStorage compatibility mirror/fallback.
- JavaScript syntax check: PASS.
- Existing V6.1.6 D-Mart OCR fixture regression: PASS (18 products, 24 units, all 18 quantity/rate assertions, ₹2,837.39 total).
- Browser/Android IndexedDB migration, reload persistence and deletion lifecycle have not yet been exercised in a real browser/device; these remain explicit verification tasks before release.
- Receipt photo blobs, categories UI, payer/payment management, and dashboards are not implemented by this foundation milestone.


## V6.4 receipt-photo retention implementation checks
- JavaScript syntax check: PASS.
- V6.1.6 receipt OCR regression: PASS (18 products, 24 units, ₹2,837.39; all 18 quantity/rate assertions passed).
- Static code review: receipt Blob is written to IndexedDB `receipts`, bill stores its receipt ID, bill detail provides local photo view, and edit/delete paths preserve or clean up attachments.
- Not yet verified in a real browser/device: IndexedDB Blob round-trip, camera/gallery capture, photo view on Android Chrome, storage-quota behaviour, and data retention across app restarts.
- Offline OCR is NOT implemented in V6.4; the current OCR script still loads Tesseract.js from jsDelivr.

## V6.6 category suggestions and manual correction
- Added 11 supported categories and product-name keyword suggestions.
- Added category selector in Add/Edit Product modal; typing a product name updates the suggested category until the user manually changes the selector.
- Saved category is attached to each product and displayed on product cards and saved bill details; bill category is derived from the most frequent product category.
- Category unit tests: PASS (15 test cases including the supplied D-Mart product names and common expense types).
- JavaScript syntax check: PASS.
- Existing V6.1.6 OCR regression: PASS (18 products, 24 units, all expected quantity/rate checks, ₹2,837.39).
- Attempted automated Chromium UI interaction testing, but the browser runtime blocked navigation to the local test server (`ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore live browser interaction, visual layout, IndexedDB category persistence after reload, and Android interaction are NOT claimed as verified; user testing is still required.
- Automatic categorisation is heuristic, not AI; uncertain names default to Other. Review category suggestions before saving.
- OCR remains online-dependent in this build. V6.6 does not claim offline OCR.


## V6.7 — payment tracking and settlement calculations
- Added bill-level vendor payment history, supporting multiple payers and partial payments. New vendor payment entries are validated against the remaining bill total.
- Added person-to-person settlement history; entries are validated against the currently calculated outstanding amount for that debtor/creditor pair.
- Net balance calculation: vendor payments minus allocated item shares, adjusted by recorded settlements. Positive balances are creditors; negative balances are debtors.
- Added removal of erroneous vendor payment and settlement entries. Participant renames update payer and settlement references. Participant removal is blocked when referenced by bill allocations or payment history.
- JavaScript syntax check: PASS.
- Payment calculation tests: PASS (₹1,500 equally shared; Bharani pays full amount; Abdul and Snekha each owe ₹500; Abdul's ₹200 partial settlement leaves Abdul owing ₹300 and Snekha owing ₹500).
- Existing V6.1.6 D-Mart OCR fixture regression: PASS (18 products, 24 units, all 18 quantity/rate assertions, ₹2,837.39).
- Existing category tests: PASS (15 cases).
- Verification boundary: automated logic and syntax tests only. Actual interactive browser/Android payment entry, persistence after reload, and APK testing have not yet been performed. Balances currently display per bill; combined all-bills dashboard remains pending. OCR still requires internet in this build.


## V6.8 — shared and individual dashboards
- Added a dashboard entry point on the home screen and a dedicated Dashboard view with Shared and Individual modes.
- Shared dashboard aggregates total bill spending, saved bill count, recorded vendor payments, category totals, each participant's allocated spending, and outstanding balances across all saved bills.
- Individual dashboard allows selecting a participant and displays allocated spending, category breakdown and net position based on recorded vendor payments.
- Balances are calculated from the existing per-bill payment and settlement records. Bills with no vendor payment records are not assumed to have a payer; dashboard explains this limitation.
- Category totals use saved item totals; reconciliation adjustments are grouped under Other.
- JavaScript syntax check: PASS.
- Dashboard aggregation tests: PASS (shared total ₹1,800 across two bills; category totals ₹1,500 Restaurants and ₹300 Groceries; individual allocations ₹750 Bharani / ₹1,050 Abdul; combined net balance +₹750 / -₹750).
- Existing V6.1.6 receipt regression: PASS (18 products, 24 units, all quantity/rate assertions, ₹2,837.39).
- Existing category tests: PASS (15 tests).
- Existing payment calculation tests: PASS.
- Verification boundary: dashboard logic and aggregation tests only. Live browser interaction, visual rendering, Android Chrome persistence and APK testing have not been performed. OCR still requires internet in this build.


## V6.8.2 — simplified payment details
- Removed the entire manual settlement interface: settlement payer/receiver selectors, settlement amount, record button, and settlement history.
- Kept the full-bill payer selector and the “Who owes whom?” summary. One participant is recorded as paying the complete bill total.
- Removed legacy settlement adjustments from the balance calculation so balances reflect item allocations and the recorded full-bill payer only. Existing historical settlement records are left in stored data for compatibility but are no longer shown or applied.
- Updated the service-worker cache version so the revised app shell can be refreshed.
- V6.8.2 payment UI regression: PASS (settlement controls absent; payer and debt summary retained; payment panel remains last; full-bill amount stored).
- JavaScript syntax check: PASS.
- Dashboard aggregation regression: PASS.
- Existing payment calculation, category suggestion, and V6.1.6 receipt OCR regression tests: PASS.
- Verification boundary: automated source/logic tests only. Live mobile browser interaction and Android APK testing have not been performed.


## V6.9 — saved-bill search, filters and dashboard export
- Added saved-bill search across bill/store names and product names.
- Added exact-date and category filters, with newest/oldest/highest/lowest sorting.
- Added dashboard PNG export showing total spending, bill count, vendor payments, category spending and participant allocations. Uses locally stored data; no cloud upload.
- Redesigned the saved-bill total/split summary card with an emerald gradient, rupee watermark and clearer share rows. Existing bill calculations and item-level split data are unchanged.
- Updated the service-worker cache key to V6.9 so installed PWA clients can refresh the app shell.
- JavaScript syntax check: PASS.
- V6.9 feature source assertions: PASS.
- Regression tests: PASS for categories (15 cases), V6.1.3, V6.1.4, V6.1.6 OCR (18 products, 24 units, ₹2,837.39), V6.7 payment logic, V6.8 payment UI, embedded bill dashboard, bill-scoped dashboard and dashboard math.
- One legacy test, `test_v6.1.5.js`, fails against the current V6.1.6 parser because it expects an obsolete pre-V6.1.6 intermediate result (₹3,337.69 rather than the validated ₹2,837.39). The later V6.1.6 regression passes. The legacy test was not changed as part of this feature update.
- Verification boundary: automated source, syntax and logic tests only. No real Android Chrome visual, touch interaction, file-share sheet, or APK test was performed in this environment.

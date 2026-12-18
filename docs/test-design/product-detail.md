# Test design: product detail

App version: 2.3.0 (mda-2.3.0-27.apk)

Evidence used:
- Project files: `.claude/qa-rules.md` (selectors, findings A11Y-01..12, OBS-01..05), `docs/test-design/catalog.md` (CAT-05, CAT-06, cart candidates CAT-07..09), `docs/test-design/login.md` (LOG-12), `features/catalog.feature`, `screens/ProductDetailScreen.ts`, `support/users.ts`.
- Screen read on `emulator-5554` with `uiautomator dump` and `screencap` (2026-12-16, files in `reports/design/`, ignored by git):
  - `product-detail-from-catalog.*`: "Sauce Labs Fleece Jacket" opened from the catalog, clean cart.
  - `product-detail-after-add.*`: the same product after tapping Add to cart once.
- `product-detail-e1.*` (2026-12-17, E1): "Sauce Labs Backpack" detail, nothing tapped on the detail. The cart already held one item (`cartTV` "1"), so the app was not clean; nothing else on the screen depends on the cart.
- `product-detail-e2.*` (2026-12-17, E2): the same detail after one tap on "−": quantity "0", Add to cart greyed out with `enabled="false"`, "−" still `enabled="true"` and drawn as at quantity 1.
- `product-detail-e3.*` (2026-12-17, E3): the same detail after tapping the 3rd star: dialog "Thank you for submitting your review!" (`sortTV`) with button "Continue" (`closeBt`, "Closes review dialog"), the same ids as in the catalog. While the dialog is open the dump contains only the dialog, not the detail behind it.
- `product-detail-e5.*` (2026-12-17, E5): the same detail after choosing Blue: the ring (`aroundIV`) moved into the Blue option; every option still `selected="false"` and `checked="false"`; the product image still shows the black backpack.
- `product-detail-e6-cart.*` (2026-12-17, E6): the cart ("My Cart") after adding the Backpack in Blue to an empty cart: one item "Sauce Labs Backpack", "$ 29.99", "Color:" (`colorTitleTV`) followed by a blue circle (`colorIV`, `content-desc` "Displays color of selected product"). The colour name appears in no `text` or `content-desc`.
- `product-detail-current.xml` (2026-12-17): catalog on screen, used only to confirm that the dump does not expose `heading`.

- User answers (2026-12-17): "−" is active at quantity 1 and works; at quantity 0 the Add to cart button becomes disabled, and tapping "−" does nothing (the quantity stays at "0"). There is no maximum quantity. No cases about the stars shown before rating. The shopper can change the colour, and the cart shows the chosen colour.

Expected outcomes were fixed on 2026-12-17 **before** any new screen read. The reads listed under "Evidence needed" only confirm texts and attributes.

## Product detail screen as observed

| Element | Visible text | `resource-id` | `content-desc` | Other |
|---|---|---|---|---|
| Menu button | — | `menuIV` | "View menu" | |
| Logo | — | `mTvTitle` | "App logo and name" | |
| Cart button | — | `cartRL` | "View cart" | no sort button (`sortIV`) on this screen |
| Cart count | "1" after one Add to cart (header on every screen) | `cartTV` (inside `cartCircleRL`, "Displays number of items in your cart") | — | absent with an empty cart |
| Product name | "Sauce Labs Fleece Jacket" | `productTV` | — | same id as the catalog title "Products" |
| Product image | — | `productIV` | "Displays selected product" | not clickable; does not change with the chosen colour (black backpack with Blue chosen, E5) |
| Price | "$ 49.99" | `priceTV` | — | |
| Rating stars | — (screenshot shows 4 of 5 filled before any rating) | `start1IV`..`start5IV` | — | clickable; `selected="false"` on all five |
| Colour list | — | `colorRV` | "Displays available colors of selected product" | "Sauce Labs Fleece Jacket": one option (Gray). "Sauce Labs Backpack" (E1): four, in this order: Black, Blue, Gray, Green |
| Colour option | coloured circle; the chosen one has a ring | clickable `ViewGroup` without id or `content-desc`; child `colorIV` with `content-desc` "Black color", "Blue color", "Gray color", "Green color" | | `colorIV` repeats in every option; its `content-desc` is unique |
| Chosen colour ring | ring around the chosen circle | `aroundIV` | "Indicates when color is selected" | present **only** inside the chosen option (Black on arrival, E1; Blue after choosing it, E5); `selected="false"` everywhere |
| Decrease quantity | "−" (lighter than "+" at quantity 1) | `minusIV` | "Decrease item quantity" | `enabled="true"` at quantity 1 and works; at quantity 0 still `enabled="true"` and drawn the same (E2), but tapping it does nothing (user, question 7; A11Y-17) |
| Quantity | "1" | `noTV` | — | |
| Increase quantity | "+" | `plusIV` | "Increase item quantity" | |
| Add to cart | "Add to cart" | `cartBt` | "Tap to add product to cart" | after the tap the shopper stays on the detail (`product-detail-after-add`); at quantity 0 greyed out and `enabled="false"` (E2) |

### States

- Cart empty (no count) / cart with items (count shown).
- Quantity 0 (Add to cart disabled; "−" enabled but does nothing) / quantity 1 (shown on arrival) / quantity above 1. No maximum.
- Default colour / another colour chosen.
- Review dialog open / closed.
- Logged out / logged in: the detail shows no session information, so it is the same partition (see dropped cases).

## Cases

Decisions by the user on 2026-12-17: PRD-01, 02, 04, 05, 06, 07, 08, 09 and 11 approved; PRD-10 dropped (question 8) and recorded as A11Y-18; data approved ("Sauce Labs Backpack" for every case). After the test review the same day, the user approved two changes: PRD-11 reaches 0 in a checked `Given` and then taps "−" once (it used to tap twice inside the `When`), and PRD-02 checks the starting quantity of 1. The expected values did not change.

Data: the first product of the catalog in the default order, "Sauce Labs Backpack" at "$ 29.99" (the same product as CAT-06). Every case starts from a clean app with the product detail opened from the catalog image.

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| PRD-01 | A shopper adds a product to the cart | State transition | not logged in, empty cart, quantity 1 | The cart shows one item and the shopper is still on the product | Cart count is exactly "1" **and** the product title is "Sauce Labs Backpack" | APP_TEXT | Button "Add to cart"; cart icon "Displays number of items in your cart"; no `cartTV` before the tap, `cartTV` "1" after it (`product-detail-from-catalog`, `product-detail-after-add`) | @regression | approved |
| PRD-02 | A shopper increases the quantity | Equivalence | quantity 1 (checked), tap "+" once | The quantity goes up by one | Quantity is exactly "2" | APP_TEXT | `plusIV` "Increase item quantity"; quantity "1" on arrival (`noTV`) | @regression | approved |
| PRD-04 | A shopper cannot add zero items to the cart | Boundary values | quantity 1 on arrival (checked), tap "−" once | The quantity is zero and the product cannot be added | Quantity is exactly "0" **and** the Add to cart button is disabled **and** the product title is "Sauce Labs Backpack" (still on the detail). Starting at 1 and reaching "0" proves that the tap registered | ASSUMPTION | User note (2026-12-17): at quantity 0 Add to cart is disabled; `cartBt` `enabled="false"` at quantity 0 (E2) | @regression @negative | approved |
| PRD-05 | The chosen quantity is added to the cart | State transition / Equivalence | quantity raised to 2 (checked), tap Add to cart | The cart shows two items | Cart count is exactly "2" | APP_TEXT | Cart icon "Displays number of items in your cart"; quantity selector next to "Add to cart" | @regression | approved |
| PRD-06 | Adding the same product again adds to the cart | State transition | product already added once (cart count "1", checked), quantity 1, tap Add to cart | The cart shows two items | Cart count is exactly "2" | APP_TEXT | Cart icon "Displays number of items in your cart" (a count of items, not of distinct products) | @regression | approved |
| PRD-07 | A shopper rates a product from its detail | Equivalence | tap the 3rd star on the detail | A thank-you message is shown | Message is exactly "Thank you for submitting your review!" **and** the "Continue" button is shown | APP_TEXT | Dialog text and button on the detail (`product-detail-e3`), the same as CAT-10 (`catalog-rating-tap`) | @regression | approved |
| PRD-08 | The chosen quantity is kept when the shopper leaves the app and comes back | Platform behavior | quantity raised to 2 (checked), app sent to the background and brought back | The same product is shown with quantity 2 | Product title is "Sauce Labs Backpack" **and** quantity is exactly "2" | PLATFORM | Android guidance: UI state is preserved when the user leaves the app and returns (same basis as LOG-12) | @regression | approved |
| PRD-09 | Raising the quantity from zero lets the shopper add the product again | State transition | quantity lowered to 0 (Add to cart disabled, checked), tap "+" once | The quantity is one and the product can be added | Quantity is exactly "1" **and** the Add to cart button is enabled | ASSUMPTION | User note (2026-12-17): Add to cart is disabled only at 0; `plusIV` "Increase item quantity" | @regression | approved |
| PRD-11 | The quantity cannot go below zero | Boundary values | quantity lowered to 0 (checked: "0" and Add to cart disabled), tap "−" once | The quantity stays at zero | Quantity is exactly "0" **and** the product title is "Sauce Labs Backpack" (still on the detail). Reaching 0 is checked before the tap, so the tap under test is the one at 0 | ASSUMPTION | User note (2026-12-17): at quantity 0 tapping "−" does nothing and the quantity stays at "0". Not exposed as `enabled="false"` (E2), so the case checks the result of tapping it | @regression @negative | approved |

Notes:
- PRD-03 ("−" from 2 to 1) was dropped: PRD-04 already proves that "−" lowers the quantity by one. Its id is not reused.
- PRD-04 no longer asserts that "−" is disabled: E2 shows it as `enabled="true"` at 0. PRD-11 checks the behaviour instead (question 7).
- "(checked)" means the step that sets up the state also confirms it, so the case cannot start from the wrong state.
- No case is tagged `@smoke`: the user left the smoke run as LOG-01 only. PRD-01 is the critical path if the user wants to add it.
- PRD-01 overlaps with the cart candidate CAT-08 (count after Back on the catalog). PRD-01 asserts the count on the detail itself; CAT-08 stays for the cart design.

## Evidence needed

None left. The user opened each state; Claude only reads it (`uiautomator dump` + `screencap`). Clean app, not logged in.

| # | State to show | What it confirms |
|---|---|---|
| E1 | Detail of "Sauce Labs Backpack", nothing tapped | **Done** (`product-detail-e1`, 2026-12-17). Colours Black (default), Blue, Gray, Green |
| E2 | Same detail after tapping "−" once (quantity 0) | **Done** (`product-detail-e2`, 2026-12-17). Add to cart `enabled="false"`; "−" `enabled="true"` |
| E3 | Same detail after tapping the 3rd star | **Done** (`product-detail-e3`, 2026-12-17). Same dialog and ids as CAT-10 |
| E5 | Same detail after choosing Blue | **Done** (`product-detail-e5`, 2026-12-17). Only the ring image moves; no state changes (A11Y-13) |
| E6 | The cart after adding the Backpack in Blue, starting from an empty cart | **Done** (`product-detail-e6-cart`, 2026-12-17). Colour shown only as a circle; no name in any attribute |
| E4 (optional) | Appium Inspector attributes of the product name (`productTV`) on the detail | **Skipped** by the user (2026-12-17) |

## Contradictions and questions

Resolved by the user (2026-12-17):

1. "−" at quantity 1 is active and works; the lighter look is not a finding. The quantity can reach 0, where Add to cart is disabled (PRD-04 rewritten, PRD-09 added).
2. No maximum quantity: no case.
3. Stars shown before rating: no case.
4. The colour can be changed and the cart shows it (PRD-10 added, later dropped: question 8).

Raised during the screen reads, all resolved by the user (2026-12-17):

5. "Sauce Labs Backpack (green)" and the Green option of "Sauce Labs Backpack" are the same backpack in a different green. Recorded as OBS-06.
6. The colour would have been found by its accessibility id (`~Blue color`). No longer needed: PRD-10 was dropped, so no exception is added to `qa-rules.md` §4.
7. At quantity 0, tapping "−" does nothing and the quantity stays at "0". PRD-11 checks it; recorded as A11Y-17.
8. PRD-10 dropped: the cart exposes the colour only as a coloured circle with the generic `content-desc` "Displays color of selected product" (E6), so only a pixel comparison could assert it. Recorded as A11Y-18.

## Assumptions (approved by the user, 2026-12-17)

- PRD-04 and PRD-09: at quantity 0 only Add to cart is disabled; it is enabled again at quantity 1.
- PRD-11: at quantity 0 "−" stays enabled (`enabled="true"`, E2) but does nothing, so the quantity stops at "0" (A11Y-17).
- Data for every case: "Sauce Labs Backpack", the first product in the default order.

## New findings

Accepted by the user and added to `.claude/qa-rules.md` §9 (2026-12-17), with A11Y-09 widened to the catalog and the product detail.

| Id | Finding | Source |
|---|---|---|
| A11Y-13 | The chosen colour is not exposed as a state: every option has `selected="false"`; the only sign is an extra image inside the chosen option (`aroundIV`) whose `content-desc` "Indicates when color is selected" describes the widget instead of saying "selected". The clickable option itself has no `content-desc` (the colour name is on a non-clickable child) | `PLATFORM` |
| A11Y-14 | The quantity (`noTV`, "1") has no label or `content-desc`, so a screen reader announces only a number, without saying that it is the quantity | `PLATFORM` |
| A11Y-15 | The Add to cart button shows "Add to cart" but its `content-desc` is "Tap to add product to cart", which replaces the visible name and is phrased as an instruction (same pattern as A11Y-04) | `PLATFORM` |
| A11Y-16 | The product image has `content-desc` "Displays selected product", the same for every product: it describes the widget instead of the product | `PLATFORM` |
| A11Y-17 | At quantity 0 the "−" button does nothing (user, 2026-12-17) but is exposed as `enabled="true"` and looks the same as at quantity 1 (E2): neither screen reader users nor sighted users can tell that it is inactive | `PLATFORM` |
| OBS-06 | The catalog sells "Sauce Labs Backpack (green)" as its own product, and "Sauce Labs Backpack" also offers a Green colour: same backpack, a different green (user, 2026-12-17). Both are called "green", so the shopper cannot tell from the name which shade they get | `APP_TEXT` |
| OBS-07 | After choosing Blue, the product image still shows the black backpack (E5), although the image's `content-desc` says it "Displays selected product". The shopper cannot see the colour they chose | `APP_TEXT` |
| A11Y-18 | In the cart the chosen colour is shown only as a coloured circle (`colorIV`) with `content-desc` "Displays color of selected product", the same for every colour (E6). A screen reader user, or a colour-blind shopper, cannot tell which colour is in the cart | `PLATFORM` |

The detail rating stars repeat A11Y-09 (no `content-desc`, `selected="false"` on all five while four are drawn filled), so A11Y-09 now covers the catalog and the product detail instead of a new id.

## Dropped cases and reason

| Candidate | Reason |
|---|---|
| The detail shows the tapped product's name and price | Already CAT-06 |
| Back returns to the catalog | Already CAT-05 (Back keeps the chosen order) |
| Cart count after Back on the catalog | Cart candidate CAT-08 |
| Adding while logged in / as each persona | Same partition: the detail shows nothing that depends on the session; the locked out user cannot log in (LOG-02) |
| Maximum quantity | No maximum (user, 2026-12-17) |
| PRD-03: "−" lowers the quantity from 2 to 1 | Same information as PRD-04 (1 to 0) |
| PRD-10: the colour the shopper chooses is added to the cart | The cart shows the colour only as an unnamed coloured circle (E6); only a pixel comparison could assert it. Dropped by the user (2026-12-17), recorded as A11Y-18 |
| The chosen colour is marked on the detail | Only shown by where the ring image (`aroundIV`) sits, not by a state (A11Y-13). The cart does not expose it either (A11Y-18) |
| Stars shown before rating | No cases (user, 2026-12-17) |
| Each star 1 to 5 shows the thank-you message | Same partition as PRD-07 |
| The star rating changes to the chosen value | Not exposed in any attribute (A11Y-09) |
| Quantity resets to 1 after Add to cart | No source says what it should be |
| Adding two different products | Belongs to the cart design (cart contents) |
| Very long product name | `uiautomator` returns the full text even when it is cut on screen, so a test cannot tell; no text input on this screen |
| Rotation | App locked to portrait (A11Y-06) |
| Keyboard covering elements | No text input |
| Tapping the product image | Not clickable; no promised behaviour |

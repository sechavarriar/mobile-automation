# Test design: catalog

App version: 2.3.0 (mda-2.3.0-27.apk)

Evidence used:
- Project files: `.claude/qa-rules.md` (selector table, findings A11Y-01..07, OBS-01..03), `docs/test-design/login.md`, `features/login.feature`, `screens/*.ts`, `support/users.ts`.
- Screen read on `emulator-5554` with `uiautomator dump` and `screencap` while the user drove the app (2026-12-16). Files in `reports/design/` (ignored by git):
  - `catalog-clean-top-menu.*`: catalog after a clean start, menu open (shows Log In).
  - `catalog-start-top.png`, `catalog-scroll-1/1b/2/2b/3/4/4b/5/6.*`, `catalog-start-bottom.xml`: full scroll of the catalog, consecutive stops overlapping by one row, down to the footer.
  - `catalog-sort-open.*`: sort dialog open, default order.
  - `catalog-sort-namedesc-top.*`, `catalog-sort-priceasc-top.*`, `catalog-sort-pricedesc-top.*`: top of the catalog after each sort option.
  - `catalog-rating-tap.*`, `catalog-rating-after.*`: after tapping the 3rd star of the first product, and after tapping Continue.
  - `product-detail-from-catalog.*`, `product-detail-after-add.*`: product detail opened from the catalog, before and after Add to cart.
  - `catalog-cart-1.*`: catalog after adding one product and pressing Back.
  - `catalog-loggedin-top.*`: catalog after logging in as the standard user (user note; the menu was not captured in this state).
- User notes (2026-12-16): tapping the product name does nothing, only the image opens the product; Add to cart keeps the shopper on the product detail.

## Catalog screen as observed

| Element | Visible text | `resource-id` | `content-desc` | Other |
|---|---|---|---|---|
| Menu button | — | `menuIV` | "View menu" | |
| Logo | — | `mTvTitle` | "App logo and name" | |
| Sort button | icon ↑AB / ↓AB / ↑$ / ↓$ | `sortIV` | "Shows current sorting order and displays available sorting options" | `content-desc` does not change with the order |
| Cart button | — | `cartRL` | "View cart" | |
| Cart count | "1" after adding one product | `cartTV` (inside `cartCircleRL`) | — (`cartCircleRL`: "Displays number of items in your cart") | absent from the screen with an empty cart |
| Title | "Products" | `productTV` | "title" | `productTV` is also the product name on the product detail |
| Product image | — | `productIV` | "Product Image" | clickable; opens the product detail |
| Product name | e.g. "Sauce Labs Backpack" | `titleTV` | "Product Title" | not clickable |
| Product price | e.g. "$ 29.99" | `priceTV` | "Product Price" | |
| Rating stars | — | `start1IV`..`start5IV` | — (`NAF="true"`) | clickable; `selected="false"` before and after rating |
| Footer | "© 2023 Sauce Labs All Rights Reserved. Terms of Service \| Privacy Policy" | — | — | Twitter, Facebook, LinkedIn icons, not clickable |

Sort dialog: title "Sort by:" (`sortTV`); options "Name - Ascending" (`nameAscCL`, "Ascending order by name"), "Name - Descending" (`nameDesCL`), "Price - Ascending" (`priceAscCL`), "Price - Descending" (`priceDesCL`). The current option has a tick (`tickNameAscIV`, "Shows which sorting order is selected") and a green background; every option has `selected="false"` and `checked="false"`.

Review dialog: message "Thank you for submitting your review!" (`sortTV`), button "Continue" (`closeBt`, "Closes review dialog").

Product detail (only what CAT-05 and CAT-06 use; `product-detail-from-catalog.xml`, each id matches one element on that screen):

| Element | Visible text | `resource-id` | `content-desc` |
|---|---|---|---|
| Product name | e.g. "Sauce Labs Fleece Jacket" | `productTV` | — |
| Price | e.g. "$ 49.99" | `priceTV` | — |
| Add to cart button | "Add to cart" | `cartBt` | "Tap to add product to cart" |

The sort button (`sortIV`) is not on the product detail.

### Products (24, default order)

| # | Product | Price |
|---|---|---|
| 1–6 | Sauce Labs Backpack, (green), (orange), (red), (violet), (yellow) | $ 29.99 |
| 7 | Sauce Labs Bike Light | $ 9.99 |
| 8–12 | Sauce Labs Bolt T-Shirt, (blue), (green), (red), (yellow) | $ 15.99 |
| 13–18 | Sauce Labs Fleece Jacket, (blue), (brown), (green), (pink), (red) | $ 49.99 |
| 19 | Sauce Labs Onesie | $ 7.99 |
| 20–24 | Test.allTheThings() T-Shirt, (pink), (purple), (turquoise), (yellow) | $ 15.99 |

Observed order of products with the same price: not by name (Price - Ascending shows "Sauce Labs Bolt T-Shirt" then "Test.allTheThings() T-Shirt"). The app does not state a tie order, so no case asserts it.

### States

- Logged out (clean start) / logged in.
- Cart empty (no count) / cart with items (count shown).
- Sort order: Name - Ascending (default), Name - Descending, Price - Ascending, Price - Descending.
- Review dialog open / closed.

## Cases

Decisions by the user on 2026-12-16: CAT-01, CAT-02, CAT-05, CAT-06 and CAT-10 approved; CAT-03 and CAT-04 approved with technique "Equivalence" (not boundary values) and CAT-03 without @smoke; @smoke only on CAT-01 and CAT-06. Later the same day the user left @smoke only on CAT-06, to keep the CI smoke run short. Finally the user removed @smoke from the catalog: the smoke run is only LOG-01. CAT-07, CAT-08 and CAT-09 moved out of this matrix (see "Candidates for the cart design").

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| CAT-01 | The catalog opens sorted by name from A to Z | Equivalence / State transition | clean start, not logged in | Catalog sorted by name ascending | Catalog title is "Products" **and** the first product is "Sauce Labs Backpack" **and** the second is "Sauce Labs Backpack (green)" | APP_TEXT | Sort dialog on a clean start shows the tick on "Name - Ascending" (`catalog-sort-open`); first products in `catalog-clean-top-menu` | @regression | approved |
| CAT-02 | A shopper sorts the catalog by name from Z to A | Equivalence | option "Name - Descending" | Catalog sorted by name descending | First product is "Test.allTheThings() T-Shirt (yellow)" **and** the second is "Test.allTheThings() T-Shirt (turquoise)" | APP_TEXT | Option text "Name - Descending" (`catalog-sort-open`); last products of the list (`catalog-scroll-6`) | @regression | approved |
| CAT-03 | A shopper sorts the catalog by price from lowest to highest | Equivalence | option "Price - Ascending" | Cheapest products first | First product is "Sauce Labs Onesie" at "$ 7.99" **and** the second is "Sauce Labs Bike Light" at "$ 9.99" | APP_TEXT | Option text "Price - Ascending"; lowest prices in the full list: $ 7.99 (only Onesie), $ 9.99 (only Bike Light) | @regression | approved |
| CAT-04 | A shopper sorts the catalog by price from highest to lowest | Equivalence | option "Price - Descending" | Most expensive products first | The first two products cost "$ 49.99" (the highest price in the catalog). Their names are not asserted: six products share that price and the app does not define a tie order | APP_TEXT | Option text "Price - Descending"; highest price in the full list: $ 49.99 (Fleece Jacket, 6 colours) | @regression | approved |
| CAT-05 | The chosen order is kept after looking at a product | State transition | "Price - Ascending" chosen, first product (Sauce Labs Onesie, checked before and after opening it) opened, Back pressed | The catalog is shown again in the chosen order | Catalog title is "Products" **and** the first product is "Sauce Labs Onesie" at "$ 7.99" | PLATFORM | Android guidance: UI state is preserved when the user navigates back to a screen (same basis as LOG-12) | @regression | approved |
| CAT-06 | A shopper opens a product from the catalog | State transition | default order, tap the image of the first product | The product detail of that product is shown | Product title is "Sauce Labs Backpack" **and** its price is "$ 29.99" **and** the sort button is not shown (proves it is not the catalog, whose title uses the same id) | ASSUMPTION | Image is the clickable element (`productIV` clickable, `titleTV` not); detail shows the tapped product's name and price (`product-detail-from-catalog`) | @regression | approved |
| CAT-10 | A shopper rates a product from the catalog | Equivalence | tap the 3rd star of the first product | A thank-you message is shown | Message is exactly "Thank you for submitting your review!" **and** the "Continue" button is shown | APP_TEXT | Dialog text and button in `catalog-rating-tap` | @regression | approved |

Note: CAT-01..04 identify each order by the first products, which differ in every order, so no sort case can pass with the default order.

## Candidates for the cart design

Moved out by the user (2026-12-16): they need the product detail screen to add a product. Ids are not reused here.

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| CAT-07 | The cart shows no item count on a fresh start | Boundary values | clean start | Empty cart: no count on the cart icon | Catalog title is "Products" **and** the cart count (`cartTV`) is not shown | APP_TEXT | Cart icon `content-desc` "Displays number of items in your cart"; no `cartTV` in `catalog-clean-top-menu` | @regression | proposed |
| CAT-08 | The cart count shows the product the shopper added | State transition | add the first product from its detail, Back to the catalog | Catalog with a cart count of one | Catalog title is "Products" **and** the cart count (`cartTV`) is exactly "1" | APP_TEXT | Cart icon `content-desc` "Displays number of items in your cart"; `cartTV` "1" in `catalog-cart-1` | @regression | proposed |
| CAT-09 | Items added before logging in stay in the cart after logging in | State transition / Equivalence | one product added while logged out, then log in as a standard user | Logged in, cart still holds the product | Catalog title is "Products" **and** the menu shows Log Out **and** the cart count is exactly "1" | ASSUMPTION | `cartTV` "1" after login in `catalog-loggedin-top`; no text on screen promises it | @regression | proposed |

## Evidence needed

None. The "sort dialog marks the chosen order" candidate was dropped (covered by A11Y-11), and the logged-in menu belonged to CAT-09, now moved to the cart candidates.

## Contradictions and questions

Resolved by the user (2026-12-16):

1. `productTV` is the catalog title and also the product name on the product detail. The catalog is identified by `productTV` with text "Products"; the reason in the `qa-rules.md` §4 table is updated.
2. The review message and the "Sort by:" label share the id `sortTV`. Agreed: they are never on screen together, so a selector still matches one element.
3. Tie order when sorting by price: asserting only the prices is enough.

## Assumptions (approved by the user, 2026-12-16)

- CAT-05: the chosen order is kept on Back (`PLATFORM`, same basis as LOG-12).
- CAT-06: tapping a product's image opens that product's detail.

## New findings

A11Y-08 to A11Y-12, OBS-04 and OBS-05 accepted by the user and added to `.claude/qa-rules.md` §9 (2026-12-16). OBS-06 dropped: no source says the stars are an average.

| Id | Finding | Source |
|---|---|---|
| A11Y-08 | Product name and price have `content-desc` "Product Title" and "Product Price", and the image "Product Image", the same for all 24 products. The `content-desc` overrides the visible text, so a screen reader announces "Product Title" instead of the product name and cannot tell products apart | `PLATFORM` |
| A11Y-09 | The rating stars have no `content-desc` (`NAF="true"`) and their state is not exposed (`selected="false"` before and after rating). A screen reader user cannot tell what a star does or what the current rating is | `PLATFORM` |
| A11Y-10 | The sort button's `content-desc` "Shows current sorting order and displays available sorting options" promises the current order but never changes; the order is only shown by the icon. It is also a long description instead of a short name (same pattern as A11Y-04) | `PLATFORM` |
| A11Y-11 | In the sort dialog the selected option is not exposed (`selected` and `checked` are `false` on every option); the selection is a separate tick image, so a screen reader does not announce which order is active | `PLATFORM` |
| A11Y-12 | The cart button's `content-desc` "View cart" does not include the item count; the count "1" is a separate text view without context | `PLATFORM` |
| OBS-04 | Tapping a product's name does nothing; only the image opens the product. Shoppers commonly tap the name | `PLATFORM` |
| OBS-05 | The "Test.allTheThings() T-Shirt" products are shown with photos of long-sleeve sweatshirts, so the picture contradicts the product name | `APP_TEXT` |

## Dropped cases and reason

| Candidate | Reason |
|---|---|
| The star rating changes to the chosen value | The rating is not exposed in any attribute (A11Y-09); a test could only compare images. Finding, not test case |
| Each star 1 to 5 shows the thank-you message | Same partition as CAT-10: same dialog, same text |
| Continue closes the review dialog | Only button of the dialog; adds little over CAT-10 |
| Tapping the product name opens the product | The app does not do it by design (OBS-04) |
| Last product in each sort order | Same information as the first products; needs a full scroll |
| Order of products with the same price | Not defined by the app (question 3) |
| The sort dialog marks the chosen order | Dropped by the user (2026-12-16): already finding A11Y-11 |
| Sorting while logged in | Same partition as logged out: the catalog content does not change with the session (`catalog-loggedin-top`) |
| Catalog content for the locked out user | Cannot log in (LOG-02); sees the logged-out catalog |
| Back on the catalog moves the app to the background | Already LOG-06 |
| Rotation | App locked to portrait (A11Y-06) |
| Keyboard covering elements | The catalog has no text input |
| Full list of 24 products and prices | Content check with no behaviour; would break on any catalog change. The sort cases already check the list's extremes |
| Footer links and social icons | Not clickable; static text |
| Catalog title is a heading / `content-desc` "title" | Already A11Y-02 |

# Test design: cart

App version: 2.3.0 (mda-2.3.0-27.apk)

Evidence used:
- Project files: `.claude/qa-rules.md`, `docs/test-design/catalog.md` (product prices, candidates CAT-07..09), `docs/test-design/product-detail.md` (PRD-01, 05, 06, 10), `features/`, `screens/`, `steps/`, `support/`.
- `product-detail-e6-cart.*` (read on 2026-12-17, in `reports/design/`, ignored by git): the cart after adding one "Sauce Labs Backpack" in Blue to an empty cart. 
- `cart-e1.*` (2026-12-19, E1): the empty cart, opened from a clean app, not logged in.
- `cart-e2.*` (2026-12-19, E2): the cart with one Backpack (black), after tapping "+" once: quantity "2", "2 Items", "$ 59.98", header count "2".
- `cart-e3-orange.*` (2026-12-19, E3 with another second product): one "Sauce Labs Onesie" ("$ 7.99") and one "Test.allTheThings() T-Shirt" ("$ 15.99"): "2 Items", "$ 23.98", header count "2". The user used the T-shirt because the Bike Light was not added (OBS-09).
- `cart-e4.*` (2026-12-19, E4): the cart after tapping "−" once with one Backpack: empty ("No Items", no count).
- `cart-e5-bolt-before.*`, `cart-e5-bolt-3.*`, `cart-e5-clean.*`, `cart-catalog-count-2.*` (2026-12-19, E5): reads made while reproducing OBS-09 and OBS-10 (questions 6 and 7).
- `cart-e3-bikelight-after-add.*` (2026-12-19): the empty cart ("No Items", no count), read after the user reported tapping Add to cart on the Bike Light.
- `catalog-sort-priceasc-top.xml`, `catalog-clean-top-menu.*`, `catalog-cart-1.*`, `catalog-loggedin-top.*` (2026-12-16): product prices, and the header with and without items.
- 2026-12-19: `emulator-5554` connected, app version confirmed, but the app was not open at first; E1 was read later the same day.

Expected outcomes were fixed on 2026-12-19, **before** reading any state listed under "Evidence needed". The exception is CRT-09, which comes from the button read in E1; its outcome was fixed without seeing what the button does.

## Cart screen as observed (one product)

| Element | Visible text | `resource-id` | `content-desc` | Other |
|---|---|---|---|---|
| Cart button (header, opens the cart) | — | `cartRL` | "View cart" | |
| Cart count (header) | "1" | `cartTV` | — | absent with an empty cart (`catalog-clean-top-menu`) |
| Screen title | "My Cart" | `productTV` | — | same id as the catalog title and the product name on the detail: identify the cart by the id **with the text "My Cart"** |
| Product list | — | `productRV` | "Displays list of selected products" | |
| Product image | — | `productIV` | "Displays selected product" | clickable; black backpack although Blue was chosen |
| Product name | "Sauce Labs Backpack" | `titleTV` | — | |
| Product price | "$ 29.99" | `priceTV` | — | |
| Stars | 4 of 5 filled | `start1IV`..`start5IV` | — | not clickable here |
| Colour | "Color:" and a coloured circle | `colorTitleTV`, `colorIV` | "Displays color of selected product" | colour not named (A11Y-18) |
| Decrease quantity | "−" | `minusIV` | "Decrease item quantity" | enabled at quantity 1 |
| Quantity | "1" | `noTV` | — | |
| Increase quantity | "+" | `plusIV` | "Increase item quantity" | |
| Remove | "Remove Item" | `removeBt` | "Removes product from cart" | |
| Total label | "Total:" | — | — | |
| Total items | "1 Items" | `itemsTV` | — | |
| Total price | "$ 29.99" | `totalPriceTV` | — | |
| Checkout button | "Proceed To Checkout" | `cartBt` | "Confirms products for checkout" | same id as Add to cart on the detail |

User actions: open the cart, increase or decrease a quantity, remove a product, proceed to checkout, tap the product image, go back.

## Empty cart as observed (E1)

| Element | Visible text | `resource-id` | `content-desc` | Other |
|---|---|---|---|---|
| Title | "No Items" | `noItemTitleTV` | — | identifies the empty cart; "My Cart" is not shown |
| Message | "Oh no! Your cart is empty. Fill it up with swag to complete your purchase." | — | — | no `resource-id`, so there is no valid selector (`qa-rules.md` §4) |
| Button | "Go Shopping" | `shoppingBt` | — | |
| Cart count (header) | — | — | — | `cartTV` absent |

### States

- Empty ("No Items") / one product / several products.
- Quantity 1 / above 1.
- Logged out / logged in.

## Cases

Decisions by the user on 2026-12-19: CRT-01 to CRT-06 approved, including the CRT-06 assumption; the outcome of CRT-08 fixed before reading E4. After E1, CRT-07, CRT-08 (as an `ASSUMPTION`) and CRT-09 approved with the expected outcomes as written, before seeing E4 or what "Go Shopping" does. Later the same day: CRT-02 and CRT-05 use the Backpack instead of the Bike Light (only the data and the calculated totals change), and CRT-10 approved. CRT-11 approved before reading E5.

Data: "Sauce Labs Backpack" at "$ 29.99" for one product. For two products, "Sauce Labs Onesie" at "$ 7.99" (first with the catalog sorted by "Price - Ascending") and "Sauce Labs Backpack" at "$ 29.99" (first in the default order): their prices differ, so a total that counts the wrong product cannot pass. Every case starts from a clean app. "(checked)" means that the setup step also confirms the state.

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| CRT-01 | A shopper sees the product they added in the cart | Equivalence | not logged in, one Backpack added, open the cart | The cart lists that product with its price and quantity | Title is "My Cart" **and** product name is "Sauce Labs Backpack" **and** price is "$ 29.99" **and** quantity is "1" **and** total price is "$ 29.99" | APP_TEXT | "My Cart", "Displays list of selected products", "Total:" (`product-detail-e6-cart`) | @regression | approved |
| CRT-02 | The total adds up the different products in the cart | Equivalence | one Onesie and one Backpack added, open the cart | Both products are listed and the total is the sum of their prices | The listed names are exactly "Sauce Labs Onesie" and "Sauce Labs Backpack", in any order **and** total items is "2 Items" **and** total price is "$ 37.98" (7.99 + 29.99) | APP_TEXT | Label "Total:" next to the item count and the price; prices in `catalog-sort-priceasc-top` | @regression | approved |
| CRT-03 | Increasing the quantity in the cart updates the total | State transition | cart with one Backpack (quantity "1" and total "$ 29.99", checked), tap "+" once | Two units, and the total covers both | Quantity is "2" **and** total items is "2 Items" **and** total price is "$ 59.98" (2 × 29.99) **and** the cart count in the header is "2" | APP_TEXT | `plusIV` "Increase item quantity"; label "Total:"; cart icon "Displays number of items in your cart" | @regression | approved |
| CRT-04 | Decreasing the quantity in the cart updates the total | State transition | cart with two Backpacks (quantity "2" and total "$ 59.98", checked), tap "−" once | One unit, and the total covers only that one | Title is "My Cart" **and** quantity is "1" **and** total price is "$ 29.99" **and** the cart count in the header is "1" | APP_TEXT | `minusIV` "Decrease item quantity"; label "Total:" | @regression | approved |
| CRT-05 | Removing a product leaves the other products in the cart | State transition | cart with one Onesie and one Backpack (both checked), remove the Onesie | Only the Backpack is left, and the total covers only that product | Title is "My Cart" **and** the listed names are exactly "Sauce Labs Backpack" **and** total price is "$ 29.99" **and** the cart count in the header is "1" | APP_TEXT | `removeBt` "Remove Item" / "Removes product from cart"; label "Total:" | @regression | approved |
| CRT-06 | Products added before logging in stay in the cart after logging in | State transition / Equivalence | one Backpack added while logged out (count "1", checked), log in as a standard user | The shopper is logged in and the cart still holds the product | In the cart, product name is "Sauce Labs Backpack" **and** quantity is "1" **and** the menu shows Log Out | ASSUMPTION | No text on screen promises it. Replaces CAT-09; also checks which product is in the cart, not only the count | @regression | approved |
| CRT-07 | Removing the only product empties the cart | Boundary values | cart with one Backpack (checked), remove it | The cart is empty | Title of the empty cart (`noItemTitleTV`) is "No Items" **and** "Sauce Labs Backpack" is not listed **and** the cart count in the header is not shown | APP_TEXT | `removeBt` "Remove Item" / "Removes product from cart"; no `cartTV` with an empty cart (`catalog-clean-top-menu`); "No Items" and "Your cart is empty" (`cart-e1`) | @regression | approved |
| CRT-08 | Decreasing the quantity from one removes the product from the cart | Boundary values | cart with one Backpack (quantity "1", checked), tap "−" once | The product is removed and the cart is empty | Title of the empty cart (`noItemTitleTV`) is "No Items" **and** "Sauce Labs Backpack" is not listed **and** the cart count in the header is not shown | ASSUMPTION | User decision (2026-12-19, question 1), fixed before reading E4; empty cart texts in `cart-e1` | @regression | approved |
| CRT-09 | A shopper with an empty cart goes back to the catalog to shop | State transition | empty cart open ("No Items", checked), tap "Go Shopping" | The product catalog is shown | Catalog title is "Products" | APP_TEXT | Button "Go Shopping" under "Fill it up with swag to complete your purchase." (`cart-e1`) | @regression | approved |
| CRT-10 | A shopper adds the Sauce Labs Bike Light to the cart | Equivalence | empty cart, Bike Light with quantity 1 (checked), tap Add to cart, open the cart | The cart holds one Bike Light | The cart count in the header is "1" **and** product name is "Sauce Labs Bike Light" **and** price is "$ 9.99" **and** quantity is "1" | APP_TEXT | Button "Add to cart"; price in `catalog-sort-priceasc-top`. Expected to fail on 2.3.0 because of OBS-09 | @regression @bug @OBS-09 | approved |
| CRT-11 | A shopper adds one Sauce Labs Bolt T-Shirt to the cart | Equivalence | empty cart, Bolt T-Shirt with quantity 1 (checked), tap Add to cart once, open the cart | The cart holds one Bolt T-Shirt | The cart count in the header is "1" **and** product name is "Sauce Labs Bolt T-Shirt" **and** quantity is "1" **and** total price is "$ 15.99" | APP_TEXT | Button "Add to cart" next to the quantity; price in `catalog-sort-priceasc-top`. Approved before reading E5. Expected to fail on 2.3.0 because of OBS-10 | @regression @bug @OBS-10 | approved |

Notes:
- No case is `@smoke`: the user keeps the smoke run to LOG-01. CRT-01 is the critical path if that changes.
- "2 Items" was written from the format of "1 Items"; E2 confirmed the text.
- CRT-10 and CRT-11 are expected to stay red until the app is fixed (`qa-rules.md` §2). The expected outcome does not change. The user tagged them `@bug` with their finding id (2026-12-20): the nightly regression leaves them out, `npm test` still runs them.
- CRT-08: E4 matches the expected outcome.
- CRT-09: if "Go Shopping" shows something else, the expected outcome does not change. The evidence is shown to the user, who decides.
- CRT-02 and CRT-05 need the second product's name: it is on screen without scrolling (E3). Its "Remove Item" is not, so CRT-05 removes the product at the top of the list without scrolling.

## Evidence needed

The user opens each state and Claude only reads it. Start from a clean app, not logged in. Close Appium and the Inspector first.

| # | State to show | What it confirms |
|---|---|---|
| E1 | The cart opened with nothing in it | **Done** (`cart-e1`, 2026-12-19). Title "No Items", message and button "Go Shopping"; no count in the header (CRT-07, CRT-08, CRT-09) |
| E2 | The cart with one Backpack, after tapping "+" once | **Done** (`cart-e2`, 2026-12-19). "2 Items" and "$ 59.98", as CRT-03 expected; the product price stays "$ 29.99" per unit |
| E3 | The cart with two different products, not scrolled | **Done with another product** (`cart-e3-orange`, 2026-12-19). Ids repeat for each product. Without scrolling, the second product shows its name and price, but not its quantity, "−", "+" or "Remove Item" |
| E4 | The cart with one Backpack, after tapping "−" once | **Done** (`cart-e4`, 2026-12-19). The product disappears: "No Items", no count in the header. Matches the outcome already fixed for CRT-08 |
| E5 | From cleared app data, "Sauce Labs Bolt T-Shirt": first its detail with nothing tapped, then after tapping Add to cart once | **Done by the user** (2026-12-19): the count goes to "10" (question 6) |

## Contradictions and questions

Resolved by the user (2026-12-19):

1. At quantity 1 in the cart, "−" removes the product (`ASSUMPTION`, CRT-08).
2. No case about the cart after logging out, or after closing and reopening the app.
3. "Proceed To Checkout" belongs to the checkout design (see "Candidates for the checkout design").
4. E3 confirmed that the ids repeat for each product, so the cart was added to the list exception in `qa-rules.md` §4: the product's position is found by its name (`titleTV`) and used for its other elements, never a fixed index.
5. The Bike Light cannot be added to the cart. First recorded as "the app takes the shopper to the empty cart" (user, 2026-12-19). The automated runs of CRT-10 (2026-12-19 and 2026-12-20) showed that the app closes when it is tapped in the catalog (`NullPointerException` in `ProductCatalogFragment.java:156`). OBS-09 corrected with the user's approval (2026-12-20); the expected outcome of CRT-10 does not change. Later the same day a wider check showed that it is not only the Bike Light: the second product closed the app in the four sort orders, while the third one opened. In the default order, after scrolling, the app also closed with the Bike Light (7th) and the Bolt T-Shirt (8th). OBS-09 widened with the user's approval (2026-12-20).
6. "Sauce Labs Bolt T-Shirt" is added 10 times instead of once: from cleared app data, one tap on Add to cart with quantity 1 took the count to "10" (reported by the user, 2026-12-19). The screen reads show the detail with quantity "1" and count "10" (`cart-e5-bolt-before`), but not the tap itself. Accepted by the user; recorded as OBS-10, with CRT-11.
7. OBS-09 repeated by the user from cleared app data (2026-12-19): the Bike Light is not added. The empty cart was read afterwards (`cart-e5-clean`).

## Candidates for the checkout design

| Candidate | Notes |
|---|---|
| "Proceed To Checkout" from the cart, logged in and logged out | Button `cartBt` in the cart, `content-desc` "Confirms products for checkout" |

## Assumptions (approved by the user, 2026-12-19)

- CRT-06: logging in keeps the products added while logged out.
- CRT-08: at quantity 1, "−" removes the product from the cart.

## New findings

A11Y-19, A11Y-20 and OBS-08 read from `product-detail-e6-cart`; OBS-09 and OBS-10 found by the user while preparing E3; OBS-09 corrected on 2026-12-20 (question 5). Accepted by the user and added to `.claude/qa-rules.md` §9 (2026-12-19).

| Id | Finding | Source |
|---|---|---|
| A11Y-19 | In the cart, the remove button shows "Remove Item" but its `content-desc` is "Removes product from cart", which replaces the visible name for screen readers and does not say which product it removes | `PLATFORM` |
| A11Y-20 | The "Proceed To Checkout" button has `content-desc` "Confirms products for checkout", which replaces the visible name for screen readers (same pattern as A11Y-04 and A11Y-15) | `PLATFORM` |
| OBS-08 | With one product the cart total reads "1 Items" instead of "1 Item" | `APP_TEXT` |
| OBS-09 | Tapping the second product in the catalog closes the app (crash), whatever the sort order. It also happened with products further down the list, so some products cannot be opened or added to the cart, such as "Sauce Labs Bike Light" | `APP_TEXT` |
| OBS-10 | "Sauce Labs Bolt T-Shirt" is added 10 times instead of once: one tap on Add to cart with quantity 1 takes the cart count to "10" | `APP_TEXT` |

Existing findings widened to the cart, accepted by the user (2026-12-19):
- A11Y-09: the stars have no `content-desc`, so the rating is not exposed.
- A11Y-14: the quantity (`noTV`) has no label.
- A11Y-16: the image is "Displays selected product" whatever the product is.
- OBS-07: the image stays black with Blue chosen.

## Dropped cases and reason

| Candidate | Reason |
|---|---|
| CAT-07: no item count on a fresh start | PRD-01 reaches exactly "1" after one add, so the cart started empty; CRT-07 covers the count disappearing |
| CAT-08: the count is shown on the catalog after Back | Same header count as PRD-01; CRT-03 to CRT-05 check that it follows the cart |
| CAT-09: items stay after logging in | Replaced by CRT-06, with a stronger assertion |
| The cart shows the chosen colour | Not exposed in any attribute (A11Y-18); dropped by the user as PRD-10 |
| Same product in two colours | The two lines could not be told apart (A11Y-18), and nothing says whether they should be one line or two |
| Adding the same product twice | The count is PRD-06; nothing says whether the cart shows one line or two |
| Maximum quantity | No maximum on the product detail (user, 2026-12-17); nothing on the cart suggests one |
| Cart as each persona | The locked out user cannot log in (LOG-02) and shops as logged out; the standard user is CRT-06 |
| Leaving the app and coming back with products in the cart | Same platform behavior as PRD-08 |
| The cart after logging out, or after closing and reopening the app | No source promises either one; no case (user, 2026-12-19) |
| Back from the cart | Standard navigation, already covered by CAT-05; no cart rule involved |
| Tapping the product image | Clickable, but nothing on screen says what it should do |
| Stars in the cart | Not clickable and not exposed (A11Y-09) |
| Very long product name | No text input, and the dump returns the full text even when it is cut on screen |
| Rotation | App locked to portrait (A11Y-06) |
| Keyboard covering elements | No text input |

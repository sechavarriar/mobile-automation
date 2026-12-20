# Test design: checkout

App version: 2.3.0 (mda-2.3.0-27.apk)

Evidence used (screens read on 2026-12-20, in `reports/design/`, ignored by git; the user drove the app):
- Project files: `.claude/qa-rules.md`, `docs/test-design/cart.md`, `features/`, `screens/`, `support/`.
- `checkout-l1.*`: the cart with one "Sauce Labs Backpack", not logged in.
- `checkout-l2.*`: the login screen, shown after "Proceed To Checkout".
- `checkout-l3.*`, `checkout-l4.*`: the shipping step, empty (after logging in) and filled in.
- `checkout-l5.*`, `checkout-l6.*`: the payment step, empty and filled in.
- `checkout-l7.*`, `checkout-l8.*`: the review step, top and bottom.
- `checkout-l9.*`, `checkout-l10.*`, `checkout-l11.*`: "Checkout Complete", the catalog after "Continue Shopping", and the cart after the purchase.
- `checkout-n1.*`: the shipping step submitted empty, already logged in.
- `checkout-n2.*`: the payment step submitted empty.
- `checkout-n3.*`: the payment step with the billing checkbox unticked.
- `checkout-n4.*`: the review step reached with the card number "4111".
- `checkout-n5.*`, `checkout-n5-top.xml`: the review step reached with the expiration date "03/20".
- `checkout-n6.*`: the review step with a separate billing address.
- `checkout-n7.*`: the payment step, empty.
- `checkout-n8a.*`, `checkout-n8b.*`: shipping filled in with "ENVIO", then the review step after entering "FACTURA" as the billing address.

The expected outcomes were fixed before reading the state they describe, except where the Notes say otherwise.

## Checkout as observed

Flow: cart → login (only when logged out) → shipping → payment → review → "Checkout Complete" → catalog.

Several ids are shared between steps, so a step is identified by its subtitle, by id **and text**:

| Step | Identified by | Button (`paymentBtn` in the three steps) | `content-desc` of the button |
|---|---|---|---|
| Shipping | `enterShippingAddressTV` "Enter a shipping address" | "To Payment" | "Saves user info for checkout" |
| Payment | `enterPaymentMethodTV` "Enter a payment method" | "Review Order" | "Saves payment info and launches screen to review checkout data" |
| Review | `enterShippingAddressTV` "Review your order" | "Place Order" | "Completes the process of checkout" |
| Complete | `completeTV` "Checkout Complete" | "Continue Shopping" (`shoopingBt`) | "Tap to open catalog" |

### Shipping, and billing address when the checkbox is unticked

Both forms have the same fields and ids. The grey values ("Rebecca Winter", "Truro"...) are examples, not content, but the dump returns them as `text`.

| Label | Field | Required (`*`) | Message when submitted empty (shipping) |
|---|---|---|---|
| Full Name* | `fullNameET` | yes | `fullNameErrorTV` "Please provide your full name." |
| Address Line 1* | `address1ET` | yes | `address1ErrorTV` "Please provide your address." |
| Address Line 2 | `address2ET` | no | — |
| City* | `cityET` | yes | `cityErrorTV` "Please provide your city." |
| State/Region | `stateET` | no | — |
| Zip Code* | `zipET` | yes | `zipErrorTV` "Please provide your zip" |
| Country* | `countryET` | yes | `countryErrorTV` "Please provide your" |

### Payment

| Label | Field | Required (`*`) | Message when submitted empty |
|---|---|---|---|
| Full Name* | `nameET` | yes | `nameErrorTV` "Value looks invalid." |
| Card Number* | `cardNumberET` | yes | none, only a red border and an icon |
| Expiration Date* | `expirationDateET` | yes | `expirationDateErrorTV` "Value looks invalid." |
| Security Code* | `securityCodeET` | yes | `securityCodeErrorTV` "Value looks invalid." |
| My billing address is the same as my shipping address. | `billingAddressCB` | — | ticked by default |

Also on screen: "You will not be charged until you review your purchase on the next screen." The app adds the spaces of the card number and the "/" of the date (reported by the user).

### Review

| Data | `resource-id` | Example read |
|---|---|---|
| Product name, price | `titleTV`, `priceTV` | "Sauce Labs Backpack", "$ 29.99" |
| Deliver Address | `fullNameTV`, `addressTV`, `cityTV`, `countryTV` | "test shoper", "dhdfags", "fdfdff v do g, fggjj", "rtegr, 12345" |
| Payment Method | `cardHolderTV`, `cardNumberTV`, `expirationDateTV` | "card test", "4111 1111 1111 1111", "Exp: 12/30" |
| Billing address, checkbox ticked | `billingAddressTV` | "Billing address is the same as shipping address" |
| Billing Address, checkbox unticked | `billFullnameTV`, `billaddressTV`, `billingCityAndStateTV`, `billingZipAndCountryTV` | "billing p", "feg,ghff", "vhfk,", "2556,ddddffgsf" |
| Delivery | `dhlTV`, `amountTV`, `arrivalTV` | "DHL Standard Delivery", "$5.99", "Estimated to arrive within 3 weeks." |
| Total | `itemNumberTV`, `totalAmountTV` | "1 Items", "$ 35.98" |

Payment, billing and delivery are only visible after scrolling down.

### States

- Logged out / logged in.
- Step: shipping, payment, review, complete.
- Billing address: same as shipping / different.

## Cases

Decisions by the user on 2026-12-20: the 15 cases approved with the expected outcomes as written, including the assumption of CHK-06, CHK-07 and CHK-08. CHK-15 approved before reading E1. Later the same day, after the first automated run (question 7): CHK-10 without `@bug`, CHK-16 added, and the message added to CHK-15.

Data, unless a case says otherwise:
- **Cart:** one "Sauce Labs Backpack" at "$ 29.99".
- **Shipping:** Test Shopper, Sample Street 45, Floor 2, Springfield, Sample State, 12345, Sampleland.
- **Payment:** Card Tester, 4012 8888 8888 1881 (a public Visa test number whose last digits differ from the first ones), 12/30, 456.
- **Billing, when different:** Billing Person, Invoice Road 9, Suite 7, Shelbyville, Other State, 67890, Otherland.

Every value is different, so showing the wrong one cannot pass. Every case starts from a clean app, and from CHK-03 on the shopper is logged in as a standard user. "(checked)" means that the setup step also confirms the state.

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| CHK-01 | A shopper who is not logged in is asked to log in before checking out | State transition | not logged in, cart open, proceed to checkout | The login form is shown instead of the checkout | Login title is "Login" **and** the Login button is shown **and** "Enter a shipping address" is not shown | ASSUMPTION | Approved by the user before reading `checkout-l2` | @regression | approved |
| CHK-02 | A shopper who logs in to check out continues with the checkout | State transition | not logged in, sent to the login form by "Proceed To Checkout" (checked), log in as a standard user | The shopper is at the shipping step, with their product still in the cart | Subtitle is "Enter a shipping address" **and** the cart count in the header is "1" | ASSUMPTION | Approved by the user before reading `checkout-l3` | @regression | approved |
| CHK-03 | A shopper completes a purchase | State transition | review step (checked), place the order | The order is confirmed | Title is "Checkout Complete" **and** message is "Thank you for your order" | APP_TEXT | Button "Place Order", "Completes the process of checkout" (`checkout-l8`); texts in `checkout-l9` | @regression | approved |
| CHK-04 | After a purchase the shopper goes back to the catalog with an empty cart | State transition | "Checkout Complete" (checked), tap Continue Shopping | The product catalog is shown and the cart is empty | Catalog title is "Products" **and** the cart count in the header is not shown **and** the cart, once opened, shows "No Items" | APP_TEXT (catalog), ASSUMPTION (cart) | "Continue Shopping", "Tap to open catalog" (`checkout-l9`); the user decided that the cart is checked at the end of the flow | @regression | approved |
| CHK-05 | The shopper reviews the product and the total, with delivery, before paying | Equivalence | shipping and payment filled in, review the order | The review shows the product, the delivery cost and a total that adds them up | Subtitle is "Review your order" **and** product name is "Sauce Labs Backpack" **and** price is "$ 29.99" **and** delivery cost is "$5.99" **and** total price is "$ 35.98" (29.99 + 5.99) | APP_TEXT | "review your purchase on the next screen" (`checkout-l5`); "DHL Standard Delivery", "Total:" (`checkout-l8`) | @regression | approved |
| CHK-06 | The shopper reviews the delivery address before paying | Equivalence | shipping and payment filled in, review the order | The review shows the address that the shopper entered | Under "Deliver Address": the name is "Test Shopper" **and** the address contains "Sample Street 45" **and** the city line contains "Springfield" and "Sample State" **and** the country line contains "Sampleland" and "12345" | ASSUMPTION | "review your purchase on the next screen" does not list the data; list proposed before reading `checkout-l7` | @regression | approved |
| CHK-07 | The shopper reviews the second line of the delivery address before paying | Equivalence | as CHK-06 | The review shows Address Line 2 | Under "Deliver Address": the name is "Test Shopper" **and** the address contains "Floor 2" | ASSUMPTION | As CHK-06. Expected to fail on 2.3.0 because of OBS-12 | @regression @bug @OBS-12 | approved |
| CHK-08 | The shopper reviews the payment method before paying | Equivalence | shipping and payment filled in, checkbox ticked, review the order | The review shows the card and that the billing address is the same | Card holder is "Card Tester" **and** the card number ends in "1881" **and** expiration is "Exp: 12/30" **and** the text "Billing address is the same as shipping address" is shown | ASSUMPTION | As CHK-06; texts in `checkout-l8` | @regression | approved |
| CHK-09 | The shopper reviews a billing address different from the delivery one | Equivalence | checkbox unticked, billing address filled in, review the order | The review shows the billing address | Under "Billing Address": the name is "Billing Person" **and** the address contains "Invoice Road 9" and "Suite 7" **and** the city line contains "Shelbyville" and "Other State" **and** the last line contains "67890" and "Otherland" | ASSUMPTION | Unticking "My billing address is the same as my shipping address." asks for another address (`checkout-n3`); approved by the user before reading `checkout-n6` | @regression | approved |
| CHK-10 | A different billing address does not change the delivery address | Equivalence | as CHK-09 | The order is still delivered to the shipping address | Under "Deliver Address": the name is "Test Shopper" **and** the address contains "Sample Street 45" **and** the country line contains "Sampleland" and "12345" | APP_TEXT | "Enter a shipping address" (`checkout-l3`) and "Deliver Address" (`checkout-l7`). | @regression | approved |
| CHK-11 | The shopper cannot go to payment without the required shipping details | Boundary values | shipping step with every field empty, continue to payment | The shopper stays at the shipping step and is told what is missing | Subtitle is "Enter a shipping address" **and** the messages are "Please provide your full name.", "Please provide your address." and "Please provide your city." **and** the Zip Code and Country messages are shown | APP_TEXT | `*` in the five labels (`checkout-l3`); texts in `checkout-n1` | @regression @negative | approved |
| CHK-12 | The shopper goes to payment without the optional shipping details | Equivalence | shipping filled in except Address Line 2 and State/Region, continue to payment | The shopper reaches the payment step | Subtitle is "Enter a payment method" | APP_TEXT | Address Line 2 and State/Region have no `*` (`checkout-l3`) | @regression | approved |
| CHK-13 | The shopper cannot review the order without the payment details | Boundary values | payment step with every field empty, review the order | The shopper stays at the payment step and the missing details are pointed out | Subtitle is "Enter a payment method" **and** the message under Full Name, Expiration Date and Security Code is "Value looks invalid." | APP_TEXT | `*` in the labels (`checkout-l5`); texts in `checkout-n2` | @regression @negative | approved |
| CHK-14 | The shopper is told that the card number is missing | Boundary values | payment filled in except the card number, review the order | The shopper stays at the payment step and a message points out the card number | Subtitle is "Enter a payment method" **and** the message under Card Number is "Value looks invalid.", as in the other payment fields | APP_TEXT | `*` in "Card Number*" (`checkout-l5`). Expected to fail on 2.3.0 because of OBS-14 | @regression @negative @bug @OBS-14 | approved |
| CHK-15 | The shopper cannot review the order without the required billing details | Boundary values | payment filled in, checkbox unticked, billing address empty, review the order | The shopper stays at the payment step | The billing checkbox is shown unticked **and** "Review your order" is not shown **and** the message under the billing Full Name is "Please provide your full name." | APP_TEXT | `*` in five of the billing labels (`checkout-n3`). Message read in an automated run (2026-12-20) | @regression @negative | approved |
| CHK-16 | Checking out again with a different billing address does not change the delivery address | State transition | the review step reached once with the default data (checked), back to the cart, checkout started again (checked), shipping, payment and a different billing address filled in, review the order | The order is still delivered to the shipping address | As CHK-06 | APP_TEXT | As CHK-10. Expected to fail on 2.3.0 because of OBS-11 | @regression @bug @OBS-11 | approved |

Notes:
- No case is `@smoke`: the user keeps the smoke run to LOG-01. CHK-03 is the critical path if that changes.
- CHK-07, CHK-14 and CHK-16 are expected to stay red until the app is fixed. Approved by the user with `@bug` and their finding id (`qa-rules.md` §2): the nightly regression leaves them out, `npm test` still runs them.
- CHK-06 and CHK-07 are separate, like CHK-09 and CHK-10, so that a known bug does not hide a new failure in the rest of the address.
- CHK-08 asserts only the end of the card number: the requirement is that the shopper recognises the card, and it must still pass if the app starts hiding the other digits (OBS-17).
- Fixed after reading the screen: the split of CHK-10 (proposed explicitly after `checkout-n6`, before `checkout-n8b`), CHK-14 (the approved outcome was "every required field points out what is missing"), and the literal texts of every message.
- CHK-04: the cart count is "1" on "Checkout Complete" (`checkout-l9`) and disappears on the catalog (`checkout-l10`). The user decided to check it only at the end (OBS-16).

## Evidence needed

| # | State to show | What it confirms |
|---|---|---|
| E1 | **Done** (read in an automated run, 2026-12-20): the app stays at the payment step and shows "Please provide your full name." The payment step with a valid card, the checkbox unticked and the billing address empty, after tapping "Review Order" | CHK-15. Its outcome is already fixed; the texts of the messages could make the assertions stronger |

## Contradictions and questions

Resolved by the user (2026-12-20):

1. Logged out, "Proceed To Checkout" asks to log in; after logging in, the shopper continues with the checkout.
2. Logged in, "Proceed To Checkout" goes straight to the shipping step.
3. The empty cart is checked at the end of the flow, not on "Checkout Complete".
4. The missing card validation is a finding, without cases.
5. CHK-13 accepts "Value looks invalid." for an empty field, although the approved outcome was that each field says that it is required. The user accepts the text; the complaint stays in OBS-14.
6. CHK-11 asserts only that the Zip Code and Country messages are shown, not their text, because they look cut off (OBS-15). No case requires the Country message to name the country: OBS-15 is enough.
7. CHK-10 passed in the first automated run, although OBS-11 was recorded as confirmed. Separate runs showed that the billing address replaces the delivery one only from the second checkout without closing the app; empty optional fields make no difference. The manual reads (`checkout-n6`, `checkout-n8b`) were taken after several checkouts. OBS-11 corrected, CHK-10 kept for the first checkout and CHK-16 added for the repeated one, all approved by the user.

## Assumptions (approved by the user, 2026-12-20)

- CHK-01, CHK-02 and CHK-09: approved before reading the screen.
- CHK-04: the empty cart is the user's decision (question 3).
- CHK-06, CHK-07 and CHK-08: "review your purchase" includes the whole delivery address and the payment method.

## New findings

Accepted by the user and added to `.claude/qa-rules.md` §9 and the README (2026-12-20).

| Id | Finding | Source |
|---|---|---|
| OBS-11 | When the shopper goes through the checkout again without closing the app, entering a different billing address replaces the delivery address: the review shows the billing details under "Deliver Address", so the order would go to the wrong place. In the first checkout after opening the app both addresses are right | `APP_TEXT` |
| OBS-12 | The review does not show Address Line 2 in the delivery address, although the billing address does show it. The shopper cannot see that the floor or apartment is missing | `APP_TEXT` |
| OBS-13 | The payment step does not validate the card: it accepts the number "4111" and the expiration date "03/20", already past. Treated as a known limitation of the demo app, like OBS-01 | `ASSUMPTION` |
| OBS-14 | With an empty card number only a red border and an icon appear, without a message; the other payment fields do show one. The messages of those fields say "Value looks invalid." when they are just empty | `APP_TEXT` |
| OBS-15 | Two messages of the shipping step look cut off: "Please provide your zip" and "Please provide your". The second one does not say what is missing | `APP_TEXT` |
| OBS-16 | "Checkout Complete" still shows "1" on the cart icon; it disappears on going back to the catalog. The shopper may think that the order was not placed | `APP_TEXT` |
| OBS-17 | The review shows the full card number, and the security code is visible while it is typed (`password="false"`). It is common to show only the last four digits | `ASSUMPTION` |
| OBS-18 | The delivery cost first appears at the review step, and only after scrolling: the total goes from "$ 29.99" in the cart to "$ 35.98" without an explanation next to it | `APP_TEXT` |
| A11Y-21 | The checkout buttons and the billing checkbox have a `content-desc` that replaces the visible name for screen readers: "To Payment" is "Saves user info for checkout", "Place Order" is "Completes the process of checkout" (same pattern as A11Y-04, A11Y-15 and A11Y-20) | `PLATFORM` |
| A11Y-22 | The "?" icon next to Security Code has no `content-desc` and is not clickable: it suggests help that nobody can open, and a screen reader does not announce it | `PLATFORM` |
| A11Y-23 | In the payment step the error icons of Full Name and Card Number have no `content-desc` (in the shipping step they say "Indicates error"). As Card Number has no message either (OBS-14), a screen reader user does not learn that it is wrong | `PLATFORM` |

Existing findings that also apply to the checkout:
- A11Y-01: no field has a `content-desc`, and the labels are separate text views.
- A11Y-09, A11Y-16 and A11Y-18: the stars, the image and the colour of the product in the review.
- OBS-08: "1 Items" in the total of the review.

## Dropped cases and reason

| Candidate | Reason |
|---|---|
| Logged in, "Proceed To Checkout" goes straight to the shipping step | Approved by the user, but already checked by the setup of CHK-03 to CHK-16 |
| Incomplete or expired card | Finding without cases (OBS-13), decided by the user |
| Unticking the checkbox shows the billing fields | CHK-09 cannot be completed without them |
| One required field missing at a time | CHK-11 already checks the message of each field |
| Several products or units in the review | The totals by product and quantity are CRT-02 and CRT-03 |
| Locked out user at the login of the checkout | Same login form as LOG-02 |
| The visual user | Not a persona in `support/users.ts` |
| The app adds the spaces of the card and the "/" of the date | Input formatting; nothing on screen promises it |
| Very long texts in the fields | Nothing on screen sets a maximum |
| Going back between steps keeps the data | Nothing on screen promises it |
| Leaving the app and coming back during the checkout | Same platform behavior as PRD-08 |
| Product image and colour in the review | Not exposed (A11Y-16, A11Y-18) |
| "Estimated to arrive within 3 weeks." | Fixed text, no rule to check |
| Rotation | App locked to portrait (A11Y-06) |
| Keyboard covering the buttons | Standard platform behavior; the shopper closes the keyboard |

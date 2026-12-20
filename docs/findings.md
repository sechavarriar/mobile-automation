# Findings

[← Back to the README](../README.md)

Accessibility and UX issues found while designing the tests. They are reported here instead of being hidden in the tests.

| Id | Finding |
|---|---|
| A11Y-01 | The username and password fields, and every field of the checkout, have no accessible name. A screen reader announces them only as "edit box" |
| A11Y-02 | The "Products" title has the content description "title", which replaces the visible text for screen readers, and it is not marked as a heading |
| A11Y-03 | The login error messages are not announced when they appear (`live-region` is off) |
| A11Y-04 | The Login button is announced as "Tap to login with given credentials" instead of its visible name, "Login" |
| A11Y-05 | Every user in the login list is announced as "Tap to use this username for login", so a screen reader user cannot tell which user they pick, or that alice is locked out |
| A11Y-06 | The app is locked to portrait, against WCAG 2.1 SC 1.3.4 (Orientation) |
| A11Y-07 | The "Login" title is not marked as a heading, so it cannot be reached with heading navigation |
| A11Y-08 | In the catalog, every product name is announced as "Product Title" and every price as "Product Price", so a screen reader user cannot tell products apart |
| A11Y-09 | The rating stars, in the catalog, on the product detail, in the cart and in the order review, have no accessible name and do not expose the current rating |
| A11Y-10 | The sort button is announced as "Shows current sorting order and displays available sorting options", but it never says which order is active |
| A11Y-11 | The sort dialog does not expose which option is selected; the selection is only a tick image |
| A11Y-12 | The cart button is announced as "View cart" without the number of items in it |
| A11Y-13 | On the product detail, the chosen colour is not exposed as selected; the only sign is a ring image, and the colour options have no accessible name |
| A11Y-14 | The quantity on the product detail and in the cart has no label, so a screen reader announces only a number |
| A11Y-15 | The Add to cart button is announced as "Tap to add product to cart" instead of its visible name, "Add to cart" |
| A11Y-16 | The product image, on the product detail, in the cart and in the order review, is announced as "Displays selected product" for every product, instead of naming the product |
| A11Y-17 | At quantity 0 the "−" button does nothing, but it is announced as enabled and looks the same as at quantity 1 |
| A11Y-18 | In the cart and in the order review, the chosen colour is only a coloured circle, announced the same for every colour, so a screen reader user or a colour-blind shopper cannot tell which colour is in the cart |
| A11Y-19 | In the cart, the Remove Item button is announced as "Removes product from cart", without its visible name or which product it removes |
| A11Y-20 | The Proceed To Checkout button is announced as "Confirms products for checkout" instead of its visible name |
| A11Y-21 | The checkout buttons and the billing checkbox are announced with a description instead of their visible name: "To Payment" is "Saves user info for checkout" and "Place Order" is "Completes the process of checkout" |
| A11Y-22 | The "?" icon next to Security Code has no accessible name and cannot be tapped, so the help it suggests is not available to anyone |
| A11Y-23 | In the payment step, the error icons of Full Name and Card Number have no accessible name. Card Number has no message either (OBS-14), so a screen reader user does not learn that it is wrong |
| OBS-01 | Login accepts any username and password except the locked out user, although the screen suggests that only the listed users are valid. Treated as a known limitation of the demo app |
| OBS-02 | The locked out message appears under the password field, so the user may think the password is wrong when the problem is the account |
| OBS-03 | With both fields empty, only "Username is required" appears. The user learns about the missing password only on a second attempt |
| OBS-04 | In the catalog, tapping a product's name does nothing; only the image opens the product |
| OBS-05 | The "Test.allTheThings() T-Shirt" products are shown with photos of long-sleeve sweatshirts |
| OBS-06 | The catalog sells "Sauce Labs Backpack (green)" as its own product, and "Sauce Labs Backpack" also offers a Green colour in another shade, so the name does not tell the shopper which green they get |
| OBS-07 | On the product detail, choosing another colour does not change the product image, so the shopper cannot see the colour they chose. The cart shows the same image |
| OBS-08 | With one product, the total in the cart and in the order review reads "1 Items" instead of "1 Item" |
| OBS-09 | Tapping the second product in the catalog closes the app (crash), whatever the sort order. It also happened with products further down the list, so some products cannot be opened or added to the cart, such as "Sauce Labs Bike Light". CRT-10 fails until the app is fixed |
| OBS-10 | One tap on Add to cart adds 10 "Sauce Labs Bolt T-Shirt" instead of 1. CRT-11 fails until the app is fixed |
| OBS-11 | When the shopper goes through the checkout again without closing the app, a different billing address replaces the delivery address, so the order would go to the wrong place. CHK-16 fails until the app is fixed |
| OBS-12 | The order review does not show Address Line 2 of the delivery address, although it shows it for the billing address. CHK-07 fails until the app is fixed |
| OBS-13 | The payment step accepts an incomplete card number ("4111") and an expired date ("03/20"). Treated as a known limitation of the demo app |
| OBS-14 | An empty card number gets a red border and an icon but no message. The other empty payment fields say "Value looks invalid." instead of saying that they are required. CHK-14 fails until the app is fixed |
| OBS-15 | Two messages of the shipping step look cut off: "Please provide your zip" and "Please provide your". The second one does not say what is missing |
| OBS-16 | "Checkout Complete" still shows "1" on the cart icon until the shopper goes back to the catalog, so they may think that the order was not placed |
| OBS-17 | The order review shows the full card number, and the security code is visible while it is typed |
| OBS-18 | The delivery cost first appears in the order review, below the visible area, so the total goes up without an explanation next to it |

# Assumptions

[← Back to the README](../README.md)

Expected outcomes that come from the team's own judgment, not from something the app states (source `ASSUMPTION` in the test design). Each one was approved by the user.

| Case | Assumption | Approved |
|---|---|---|
| LOG-03 | After a refused login, the standard user can still log in normally in the same session | 2026-12-15 |
| LOG-04 | The logged out state is shown by the menu: Log In is offered and Log Out is not | 2026-12-15 |
| LOG-09, LOG-10 | A login with an empty username or password is refused | 2026-12-15 |
| CAT-06 | Tapping a product's image in the catalog opens that product's detail | 2026-12-16 |
| PRD-04, PRD-09 | At quantity 0 only Add to cart is disabled, and it is enabled again at quantity 1 | 2026-12-17 |
| PRD-11 | At quantity 0 the "−" button does nothing, so the quantity stops at zero | 2026-12-17 |
| CRT-06 | Products added while logged out stay in the cart after logging in | 2026-12-19 |
| CRT-08 | At quantity 1 in the cart, the "−" button removes the product | 2026-12-19 |
| CHK-01, CHK-02 | A shopper who is not logged in is asked to log in before checking out, and then continues with the checkout | 2026-12-20 |
| CHK-04 | The cart is empty once the shopper goes back to the catalog after a purchase | 2026-12-20 |
| CHK-06, CHK-07, CHK-08 | The order review shows the whole delivery address and the payment method | 2026-12-20 |
| CHK-09 | The shopper can enter a billing address different from the shipping one, and the order review shows it | 2026-12-20 |

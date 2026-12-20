# Mobile test automation: a shopping app on Android

[![Android tests](https://github.com/sechavarriar/mobile-automation/actions/workflows/android-tests.yml/badge.svg)](https://github.com/sechavarriar/mobile-automation/actions/workflows/android-tests.yml)

**I automated a shopping app from login to checkout, and found bugs that would cost a real store money.**

**54** automated scenarios · **5** screens · **41** documented findings · regression run **every night** on an Android emulator in the cloud

### [▶ See the live test report](https://sechavarriar.github.io/mobile-automation/) · [Contact me on LinkedIn](https://www.linkedin.com/in/sechavarriar/)

<table>
<tr>
<td width="300">

<img src="docs/images/purchase.gif" width="280" alt="An automated test logs in, adds a backpack to the cart, fills in the address and the card, and completes the purchase">

</td>
<td>

### Bugs worth reading

📦 **The order can go to the wrong address.** Check out a second time with a different billing address, and it replaces the delivery address.

🛒 **One tap adds 10 T-shirts.** The shopper asks for one and the cart gets ten.

💥 **The app closes when a product is opened.** It happens with the second product of the catalog, in any order.

♿ **Blind shoppers cannot tell products apart.** A screen reader announces every product as "Product Title".

[All 41 findings →](docs/findings.md)

*Left: a real test run buying a backpack on its own (sped up).*

</td>
</tr>
</table>

## Tests anyone can read

Every test is written in plain English, so a product owner can check it without reading code. This one catches the T-shirt bug:

```gherkin
Scenario: A shopper adds one Sauce Labs Bolt T-Shirt to the cart
  Given I have sorted the catalog by "Price - Ascending"
  And I am looking at "Sauce Labs Bolt T-Shirt"
  And the quantity is 1
  When I add the product and open the cart
  Then the cart should show 1 item
  And the cart should hold 1 "Sauce Labs Bolt T-Shirt"
  And the total price should be "$ 15.99"
```

## How it works

![AI designs the test cases from the real screen, a person approves them, AI writes and reviews the tests, GitHub Actions checks the code and runs the tests on an Android emulator, a person merges, and the report is published](docs/images/how-it-works.svg)

AI speeds up the work, and a person makes the decisions: no test is written until its case is approved. [How the AI workflow works →](docs/ai-workflow.md)

## What this project shows

- **Test design before code.** Every case comes from an [approved matrix](docs/test-design/checkout.md) that says where its expected result comes from.
- **Tests that can be trusted.** Each scenario starts from a clean app, and every assertion was made to fail once to prove that it catches a real problem.
- **Honest results.** A test is never changed to hide a bug. The 5 scenarios that fail because of the app stay in the suite, each linked to its finding.
- **A complete CI pipeline.** Every pull request is checked on an Android 14 emulator. A failure keeps a screenshot and the logs.

**Built with:** WebdriverIO 10 · Appium 4 · Cucumber · TypeScript · Allure · GitHub Actions · Claude Code

## Coverage

| Area | Scenarios | Includes |
|---|---|---|
| Login | 11 | Valid and locked out users, log out, empty fields, leaving and coming back to the app |
| Catalog | 7 | Sorting by name and price, opening a product, rating a product |
| Product detail | 9 | Adding to the cart, quantities and their limits, rating |
| Cart | 11 | Products, totals, changing quantities, removing products, the empty cart |
| Checkout | 16 | Shipping and payment, required fields, order review, completing the purchase |

## Run it

You need Node.js 24.22.1 or later, JDK 17, an Android emulator running and the app's APK in `apps/` ([full setup](docs/engineering-notes.md#run-locally)).

```bash
npm ci
npm run test:smoke
```

## More detail

| Document | What is in it |
|---|---|
| [Findings](docs/findings.md) | The 41 bugs, accessibility problems and observations |
| [Test design](docs/test-design/) | The approved cases for each screen, with their evidence |
| [Assumptions](docs/assumptions.md) | Expected results that come from judgment, not from the app |
| [AI workflow](docs/ai-workflow.md) | The rules, skills and review agent, and what happens when the app changes |
| [Engineering notes](docs/engineering-notes.md) | Project structure, commands, CI and tooling decisions |

The app under test is [My Demo App 2.3.0](https://github.com/saucelabs/my-demo-app-android), a public demo app by Sauce Labs. The test data is fictitious, including the card: no real purchase is made.

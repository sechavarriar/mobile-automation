# Test design: login

App version: 2.3.0 (mda-2.3.0-27.apk)

Evidence used:
- Project files: `.claude/qa-rules.md` (selector table, findings A11Y-01..03 and OBS-01), `features/login.feature`, `steps/login.steps.ts`, `screens/*.ts`, `support/users.ts`.
- Manual exploration on `emulator-5554`, app `mda-2.3.0-27.apk`, each attempt from a clean app (`pm clear`), UI captured with `uiautomator dump` (2026-12-15). Captured attributes are quoted in the Evidence column.
- User notes (2026-12-15): the app does not rotate to landscape; logout leads to the login screen.
- Appium session (UiAutomator2, `noReset`, clean app via `mobile: clearApp`) after submitting the empty form (2026-12-15): `heading` and `live-region` read from the page source.

## Login screen as observed

| Element | Visible text | `resource-id` | `content-desc` | Other |
|---|---|---|---|---|
| Screen title | "Login" | `loginTV` | — | |
| Instruction | "Select a username and password from the list below, or click on the username to automatically populate the username and password." | `selectTextTV` | — | |
| Username label / field | "Username" | `usernameTV` / `nameET` | — / — | |
| Password label / field | "Password" | `passwordTV` / `passwordET` | — / — | `password="true"`; typed text shown as "•••••••0" then "••••••••" |
| Login button | "Login" | `loginBtn` | "Tap to login with given credentials" | |
| Listed user 1 | "bod@example.com" / "10203040" | `username1TV` / `password1TV` | "Tap to use this username for login" | |
| Listed user 2 | "alice@example.com (locked out)" | `username2TV` | "Tap to use this username for login" | no password text shown |
| Listed user 3 | "visual@example.com" | `username3TV` | "Visual User Login" | no password text shown |
| Username error | "Username is required" | `nameErrorTV` | — | appears on submit with empty username |
| Password error | "Enter Password" / "Sorry this user has been locked out." | `passwordErrorTV` | — | |

## Exploration results (empty fields)

| Attempt | Result |
|---|---|
| Both fields empty, tap Login | Only "Username is required" (`nameErrorTV`); no password message; stays on the login screen |
| Username empty, password "10203040" | "Username is required" (`nameErrorTV`); stays on the login screen |
| Username "bod@example.com", password empty | "Enter Password" (`passwordErrorTV`); stays on the login screen |

Conclusion: OBS-01 does not cover empty fields. The app validates them, so they are test cases, not findings.

## Cases

Changes approved by the user on 2026-12-15: LOG-01 and LOG-02 receive ids (they were already automated); LOG-05 and LOG-11 assert the masked password length; LOG-06 also asserts that the app is still running (`qa-rules.md` §7); LOG-08 has a new single outcome.

Further changes approved by the user on 2026-12-15: LOG-06 asserts that the app moves to the background (replaces the "login form not shown" and "still running" checks); LOG-11 checks only the autofill.

Change by the user on 2026-12-16: @smoke is only on LOG-01, the single smoke scenario of the project, to keep the CI checks short. LOG-04 and every catalog case are @regression only.

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| LOG-01 | A registered shopper logs in | Equivalence | standard user | Product catalog, user logged in | Catalog title is "Products" **and** the menu shows Log Out | APP_TEXT | List shows "bod@example.com" / "10203040" as a usable user (`username1TV`, `password1TV`) | @smoke @regression | approved |
| LOG-02 | A locked out shopper cannot log in | Equivalence | locked out user | Login is refused with the lockout message | Message (`passwordErrorTV`) is exactly "Sorry this user has been locked out." **and** the menu still offers Log In and not Log Out | APP_TEXT | List shows "alice@example.com (locked out)" (`username2TV`); message from `features/login.feature` | @regression @negative | approved |
| LOG-03 | A shopper who was locked out logs in with a valid account | State transition | locked out user, then standard user (same session) | The lockout message does not block a later valid login: product catalog, user logged in | First attempt shows exactly "Sorry this user has been locked out."; after the second attempt the catalog title is "Products" **and** the menu shows Log Out | APP_TEXT | List shows "bod@example.com" as a usable user and "alice@example.com (locked out)" (`username1TV`, `username2TV`) | @regression | approved |
| LOG-04 | A logged in shopper logs out | State transition | standard user | After confirming the logout dialog the app shows the login screen and the shopper is logged out | Login screen title (`loginTV`) is "Login" **and** the menu shows Log In (`~Login Menu Item`) **and** does not show Log Out (`~Logout Menu Item`) | APP_TEXT | Logout confirmation is a standard Android dialog with a positive button `android:id/button1` (`qa-rules.md` §4); `~Logout Menu Item` verified in the Inspector by the user (2026-12-15); user note: logout leads to the login screen | @regression | approved |
| LOG-05 | The password is hidden while the shopper types it | Platform behavior | standard user's password | Typed characters are masked | `passwordET` attribute `password` is `true` **and** its text has the same length as the typed password **and** is not equal to it | PLATFORM | Android password fields use a password input type so characters are not shown; observed `password="true"` on `passwordET` | @regression | approved |
| LOG-06 | Going back after logging in does not return to the login form | State transition / Platform behavior | standard user, on the product catalog | Pressing the phone's Back button on the catalog (the app's root screen) moves the app to the background | App state becomes "running in background" (state 2 or 3; both mean background, one outcome) | PLATFORM | Android: Back on the root screen of an app moves the app to the background | @regression | approved |
| LOG-08 | The shopper can tap Login while the keyboard is open | Platform behavior | standard user's username and password typed, keyboard still shown | Tapping Login without hiding the keyboard logs the shopper in | Keyboard is shown before the tap; after tapping Login without hiding it, catalog title is "Products" **and** the menu shows Log Out. If the keyboard covers the button, the tap does not reach it and the outcome fails | PLATFORM | Android guidance: the on-screen keyboard must not permanently cover interactive content | @regression | approved |
| LOG-09 | A shopper taps Login without entering anything | Boundary values | both fields empty | Login is refused and the shopper is told the username is required | Message (`nameErrorTV`) is exactly "Username is required" **and** the menu still offers Log In | APP_TEXT | Observed `nameErrorTV` text "Username is required" after submitting an empty form | @regression @negative | approved |
| LOG-10 | A shopper forgets to enter the password | Boundary values | standard user's username, empty password | Login is refused and the shopper is asked for the password | Message (`passwordErrorTV`) is exactly "Enter Password" **and** the menu still offers Log In | APP_TEXT | Observed `passwordErrorTV` text "Enter Password" after submitting with an empty password | @regression @negative | approved |
| LOG-11 | A shopper fills in the login by tapping a listed username | Equivalence / State transition | tap "bod@example.com" in the list | Username and password are filled in automatically | Username field text is "bod@example.com" **and** password field text has the length of the listed password. Logging in afterwards is not part of this case (covered by LOG-01) | APP_TEXT | Instruction: "…or click on the username to automatically populate the username and password." (`selectTextTV`); listed password "10203040" (`password1TV`) | @regression | approved |
| LOG-12 | A typed username is kept when the shopper leaves the app and comes back | Platform behavior | username bod@example.com typed, not submitted; app sent to the background and brought back | The login screen is still shown with the username in the field | Login screen title (`loginTV`) is "Login" **and** username field text equals "bod@example.com" | PLATFORM | Android guidance: user input in UI state is preserved when the user leaves the app and returns | @regression | approved |

Note on LOG-09/LOG-10: the exact message texts come from the screen (APP_TEXT). That an empty field must be refused is a sensible expectation, but the screen does not promise it in advance. Approved by the user (2026-12-15).

## Evidence needed

None. The last item (Inspector attributes) was read in an Appium session on 2026-12-15: `loginTV` has `heading="false"`, `nameErrorTV` has `live-region="0"`.

## Contradictions and questions

None open.

## Assumptions (approved by the user, 2026-12-15)

- LOG-03: the standard user is expected to log in normally after a failed attempt in the same session. This follows from APP_TEXT (bod@example.com is a listed user), but that a previous error does not leave the screen in a blocked state is not stated by the app.
- LOG-04: the logged out state is defined by the menu (Log In shown, Log Out absent), the same rule used for "I should not be logged in" in the current steps.
- LOG-09/LOG-10: empty fields must be refused (see note under the table).

## New findings

Accepted by the user and added to `.claude/qa-rules.md` §9 (2026-12-15).

| Id | Finding | Source |
|---|---|---|
| A11Y-04 | The Login button shows "Login" but its `content-desc` is "Tap to login with given credentials". This replaces the visible name for screen readers and is phrased as an instruction; Android guidance is that the label names the control briefly | `PLATFORM` |
| A11Y-05 | The listed usernames have `content-desc` "Tap to use this username for login" (and "Visual User Login"), which replaces the visible email. A screen reader user hears the same phrase for bod and alice, so cannot tell which user they pick or that alice is locked out | `PLATFORM` |
| OBS-02 | The locked out message is shown in the password error view (`passwordErrorTV`), although the problem is the account, not the password. A user may think the password is wrong | `APP_TEXT` |
| OBS-03 | With both fields empty only "Username is required" appears; the shopper learns about the missing password only on a second attempt | `PLATFORM` |

Accepted by the user and added to `.claude/qa-rules.md` §9 (2026-12-15):

| Id | Finding | Source |
|---|---|---|
| A11Y-06 | The app is locked to portrait. Accessibility guidance (WCAG 2.1 SC 1.3.4 Orientation) asks content not to be restricted to one orientation unless essential; users with a device mounted in landscape cannot use it | `PLATFORM` |
| A11Y-07 | The "Login" screen title (`loginTV`) is not marked as a heading (`heading="false"`), so screen reader users cannot jump to it with heading navigation. Same issue as A11Y-02 on the catalog title | `PLATFORM` |
| A11Y-03 (wording) | Extend A11Y-03 to every login error message: "Username is required" (`nameErrorTV`) also has `live-region="0"` and is not announced. Proposed new text: "The login error messages (`nameErrorTV`, `passwordErrorTV`) are not announced when they appear (`live-region` 0)" | `PLATFORM` |

## Dropped cases and reason

| Candidate | Reason |
|---|---|
| Wrong password or unregistered username is rejected | The app cannot meet it by design (OBS-01). Finding, not test case |
| Locked out user with a wrong password | No new information given OBS-01 (decided by the user, 2026-12-15) |
| Username in upper case / with spaces | Given OBS-01, every variant is accepted; no new information |
| Username empty, password filled | Same partition as LOG-09 (empty username): same message, same element |
| Tapping alice@example.com in the list fills the fields | Same partition as LOG-11; the lockout itself is already automated |
| Standard user logs in a second time | Duplicate of the automated "A registered shopper logs in" |
| Login error is announced by the screen reader | Already finding A11Y-03 (`live-region` 0); the app cannot meet it today |
| Username and password fields have accessible names | Already finding A11Y-01 |
| LOG-07: typed username kept after rotation | The app does not rotate to landscape (user note, 2026-12-15). Replaced by LOG-12 (background and back) |
| Back button from the login screen while logged out | Normal back navigation, not specific to login; little information |
| Very long text in username and password | Postponed by the user (2026-12-15); revisit later |
| visual@example.com as a persona | Same outcome as a standard login: OBS-01 means any username and password logs in, so it adds no information on the login screen (decided by the user, 2026-12-15) |

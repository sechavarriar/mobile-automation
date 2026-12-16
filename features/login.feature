Feature: Log in
  As a shopper
  I want to log in to the store
  So that I can shop with my account

  Background:
    Given I am on the login screen

  @LOG-01 @smoke @regression
  Scenario: A registered shopper logs in
    When I log in as a standard user
    Then I should see the product catalog
    And I should be logged in

  @LOG-02 @regression @negative
  Scenario: A locked out shopper cannot log in
    When I log in as a locked out user
    Then I should see the message "Sorry this user has been locked out." under the password
    And I should not be logged in

  @LOG-03 @regression
  Scenario: A shopper who was locked out logs in with a valid account
    Given I was refused as a locked out user with the message "Sorry this user has been locked out."
    When I log in as a standard user
    Then I should see the product catalog
    And I should be logged in

  @LOG-04 @smoke @regression
  Scenario: A logged in shopper logs out
    Given I am logged in as a standard user
    When I log out
    Then I should see the login screen
    And I should not be logged in

  @LOG-05 @regression
  Scenario: The password is hidden while the shopper types it
    When I type the standard user's password
    Then the standard user's password should be hidden

  @LOG-06 @regression
  Scenario: Going back after logging in does not return to the login form
    Given I am logged in as a standard user
    When I press the phone's Back button
    Then the app should move to the background

  @LOG-08 @regression
  Scenario: The shopper can tap Login while the keyboard is open
    Given I have typed the standard user's username and password with the keyboard open
    When I tap Login
    Then I should see the product catalog
    And I should be logged in

  @LOG-09 @regression @negative
  Scenario: A shopper taps Login without entering anything
    When I try to log in without entering anything
    Then I should see the message "Username is required" under the username
    And I should not be logged in

  @LOG-10 @regression @negative
  Scenario: A shopper forgets to enter the password
    When I try to log in as a standard user without a password
    Then I should see the message "Enter Password" under the password
    And I should not be logged in

  @LOG-11 @regression
  Scenario: A shopper fills in the login by tapping a listed username
    When I pick the standard user from the list of usernames
    Then the standard user's username and password should be filled in

  @LOG-12 @regression
  Scenario: A typed username is kept when the shopper leaves the app and comes back
    Given I have typed the standard user's username
    When I leave the app and come back
    Then I should see the login screen
    And the username field should show the standard user's username

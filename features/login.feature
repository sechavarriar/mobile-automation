Feature: Log in
  As a shopper
  I want to log in to the store
  So that I can shop with my account

  Background:
    Given I am on the login screen

  Scenario: A registered shopper logs in
    When I log in as a standard user
    Then I should see the product catalog
    And I should be logged in

  Scenario: A locked out shopper cannot log in
    When I log in as a locked out user
    Then I should see the message "Sorry this user has been locked out."
    And I should not be logged in
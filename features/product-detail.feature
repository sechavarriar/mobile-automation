Feature: Choose a product to buy
  As a shopper
  I want to choose how many of a product I want and add it to my cart
  So that I buy exactly what I need

  Background:
    Given I am looking at the first product, "Sauce Labs Backpack"

  @PRD-01 @regression
  Scenario: A shopper adds a product to the cart
    When I add the product to the cart
    Then the cart should show 1 item
    And I should still be looking at "Sauce Labs Backpack"

  @PRD-02 @regression
  Scenario: A shopper increases the quantity
    Given the quantity is 1
    When I increase the quantity
    Then the quantity should be 2

  @PRD-04 @regression @negative
  Scenario: A shopper cannot add zero items to the cart
    Given the quantity is 1
    When I decrease the quantity
    Then the quantity should be 0
    And the "Add to cart" button should be disabled
    And I should still be looking at "Sauce Labs Backpack"

  @PRD-05 @regression
  Scenario: The chosen quantity is added to the cart
    Given I have raised the quantity to 2
    When I add the product to the cart
    Then the cart should show 2 items

  @PRD-06 @regression
  Scenario: Adding the same product again adds to the cart
    Given I have added the product to the cart once
    When I add the product to the cart
    Then the cart should show 2 items

  @PRD-07 @regression
  Scenario: A shopper rates a product from its detail
    When I rate the product with 3 stars
    Then I should see the message "Thank you for submitting your review!" with a Continue button

  @PRD-08 @regression
  Scenario: The chosen quantity is kept when the shopper leaves the app and comes back
    Given I have raised the quantity to 2
    When I leave the app and come back
    Then I should still be looking at "Sauce Labs Backpack"
    And the quantity should be 2

  @PRD-09 @regression
  Scenario: Raising the quantity from zero lets the shopper add the product again
    Given I have lowered the quantity to 0
    When I increase the quantity
    Then the quantity should be 1
    And the "Add to cart" button should be enabled

  @PRD-11 @regression @negative
  Scenario: The quantity cannot go below zero
    Given I have lowered the quantity to 0
    When I decrease the quantity
    Then the quantity should be 0
    And I should still be looking at "Sauce Labs Backpack"

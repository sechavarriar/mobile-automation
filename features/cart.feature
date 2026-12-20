Feature: Review the cart before buying
  As a shopper
  I want to see and change what is in my cart
  So that I pay only for what I want

  @CRT-01 @regression
  Scenario: A shopper sees the product they added in the cart
    Given I am looking at "Sauce Labs Backpack"
    And I have added the product to the cart once
    When I open the cart
    Then the cart should hold 1 "Sauce Labs Backpack" at "$ 29.99"
    And the total price should be "$ 29.99"

  @CRT-02 @regression
  Scenario: The total adds up the different products in the cart
    Given I have sorted the catalog by "Price - Ascending"
    And I have added "Sauce Labs Onesie" to the cart
    And I have sorted the catalog by "Name - Ascending"
    And I have added "Sauce Labs Backpack" to the cart
    When I open the cart
    Then the cart should list only "Sauce Labs Onesie" and "Sauce Labs Backpack"
    And the total should be "2 Items" for "$ 37.98"

  @CRT-03 @regression
  Scenario: Increasing the quantity in the cart updates the total
    Given my cart holds 1 "Sauce Labs Backpack" for a total of "$ 29.99"
    When I increase the quantity of "Sauce Labs Backpack" in the cart
    Then the cart should hold 2 "Sauce Labs Backpack"
    And the total should be "2 Items" for "$ 59.98"
    And the cart should show 2 items

  @CRT-04 @regression
  Scenario: Decreasing the quantity in the cart updates the total
    Given my cart holds 2 "Sauce Labs Backpack" for a total of "$ 59.98"
    When I decrease the quantity of "Sauce Labs Backpack" in the cart
    Then the cart should hold 1 "Sauce Labs Backpack"
    And the total price should be "$ 29.99"
    And the cart should show 1 item

  @CRT-05 @regression
  Scenario: Removing a product leaves the other products in the cart
    Given I have sorted the catalog by "Price - Ascending"
    And I have added "Sauce Labs Onesie" to the cart
    And I have sorted the catalog by "Name - Ascending"
    And I have added "Sauce Labs Backpack" to the cart
    And I am looking at my cart with "Sauce Labs Onesie" and "Sauce Labs Backpack"
    When I remove "Sauce Labs Onesie" from the cart
    Then the cart should list only "Sauce Labs Backpack"
    And the total price should be "$ 29.99"
    And the cart should show 1 item

  @CRT-06 @regression
  Scenario: Products added before logging in stay in the cart after logging in
    Given I am looking at "Sauce Labs Backpack"
    And I have added the product to the cart once
    And I am on the login screen
    When I log in as a standard user
    Then my cart should still hold 1 "Sauce Labs Backpack"
    And I should be logged in

  @CRT-07 @regression
  Scenario: Removing the only product empties the cart
    Given my cart holds 1 "Sauce Labs Backpack" for a total of "$ 29.99"
    When I remove "Sauce Labs Backpack" from the cart
    Then I should see the empty cart with the title "No Items"
    And "Sauce Labs Backpack" should not be in the cart
    And the cart should show no item count

  @CRT-08 @regression
  Scenario: Decreasing the quantity from one removes the product from the cart
    Given my cart holds 1 "Sauce Labs Backpack" for a total of "$ 29.99"
    When I decrease the quantity of "Sauce Labs Backpack" in the cart
    Then I should see the empty cart with the title "No Items"
    And "Sauce Labs Backpack" should not be in the cart
    And the cart should show no item count

  @CRT-09 @regression
  Scenario: A shopper with an empty cart goes back to the catalog to shop
    Given I am looking at my empty cart
    When I tap Go Shopping
    Then I should see the product catalog

  @CRT-10 @regression @bug @OBS-09
  Scenario: A shopper adds the Sauce Labs Bike Light to the cart
    Given I have sorted the catalog by "Price - Ascending"
    And I am looking at "Sauce Labs Bike Light"
    And the quantity is 1
    When I add the product and open the cart
    Then the cart should show 1 item
    And the cart should hold 1 "Sauce Labs Bike Light" at "$ 9.99"

  @CRT-11 @regression @bug @OBS-10
  Scenario: A shopper adds one Sauce Labs Bolt T-Shirt to the cart
    Given I have sorted the catalog by "Price - Ascending"
    And I am looking at "Sauce Labs Bolt T-Shirt"
    And the quantity is 1
    When I add the product and open the cart
    Then the cart should show 1 item
    And the cart should hold 1 "Sauce Labs Bolt T-Shirt"
    And the total price should be "$ 15.99"

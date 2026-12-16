Feature: Browse the catalog
  As a shopper
  I want to browse and sort the products in the store
  So that I can find what I want to buy

  @CAT-01 @regression
  Scenario: The catalog opens sorted by name from A to Z
    When I open the app
    Then I should see the product catalog
    And the first product should be "Sauce Labs Backpack"
    And the second product should be "Sauce Labs Backpack (green)"

  @CAT-02 @regression
  Scenario: A shopper sorts the catalog by name from Z to A
    When I sort the catalog by "Name - Descending"
    Then the first product should be "Test.allTheThings() T-Shirt (yellow)"
    And the second product should be "Test.allTheThings() T-Shirt (turquoise)"

  @CAT-03 @regression
  Scenario: A shopper sorts the catalog by price from lowest to highest
    When I sort the catalog by "Price - Ascending"
    Then the first product should be "Sauce Labs Onesie" at "$ 7.99"
    And the second product should be "Sauce Labs Bike Light" at "$ 9.99"

  @CAT-04 @regression
  Scenario: A shopper sorts the catalog by price from highest to lowest
    When I sort the catalog by "Price - Descending"
    Then the first product should cost "$ 49.99"
    And the second product should cost "$ 49.99"

  @CAT-05 @regression
  Scenario: The chosen order is kept after looking at a product
    Given I have sorted the catalog by "Price - Ascending"
    And I am looking at the first product, "Sauce Labs Onesie"
    When I press the phone's Back button
    Then I should see the product catalog
    And the first product should be "Sauce Labs Onesie" at "$ 7.99"

  @CAT-06 @regression
  Scenario: A shopper opens a product from the catalog
    When I open the first product
    Then I should see the details of "Sauce Labs Backpack" at "$ 29.99"

  @CAT-10 @regression
  Scenario: A shopper rates a product from the catalog
    When I rate the first product with 3 stars
    Then I should see the message "Thank you for submitting your review!" with a Continue button

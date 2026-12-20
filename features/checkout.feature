Feature: Check out
  As a shopper
  I want to enter my details and review my order before I pay
  So that I receive what I bought at the right address

  Rule: A shopper needs to log in to check out

    Background:
      Given my cart holds 1 "Sauce Labs Backpack" for a total of "$ 29.99"

    @CHK-01 @regression
    Scenario: A shopper who is not logged in is asked to log in before checking out
      When I proceed to checkout
      Then I should see the login screen
      And I should have to log in before entering a shipping address

    @CHK-02 @regression
    Scenario: A shopper who logs in to check out continues with the checkout
      Given I was asked to log in when I proceeded to checkout
      When I log in as a standard user
      Then I should be asked to "Enter a shipping address"
      And the cart should show 1 item

  Rule: A logged in shopper enters their details, reviews the order and pays

    Background:
      Given I am on the login screen
      And I am logged in as a standard user
      And my cart holds 1 "Sauce Labs Backpack" for a total of "$ 29.99"
      And I have proceeded to checkout

    @CHK-03 @regression
    Scenario: A shopper completes a purchase
      Given I have entered my shipping address
      And I have entered my card
      And I have reviewed my order
      When I place the order
      Then I should see the confirmation "Checkout Complete" with the message "Thank you for your order"

    @CHK-04 @regression
    Scenario: After a purchase the shopper goes back to the catalog with an empty cart
      Given I have entered my shipping address
      And I have entered my card
      And I have reviewed my order
      And I have placed the order
      When I continue shopping
      Then I should see the product catalog
      And my cart should be empty

    @CHK-05 @regression
    Scenario: The shopper reviews the product and the total, with delivery, before paying
      Given I have entered my shipping address
      And I have entered my card
      When I review my order
      Then I should see my order under "Review your order"
      And the order should hold "Sauce Labs Backpack" at "$ 29.99"
      And the delivery should cost "$5.99"
      And the order total should be "$ 35.98"

    @CHK-06 @regression
    Scenario: The shopper reviews the delivery address before paying
      Given I have entered my shipping address
      And I have entered my card
      When I review my order
      Then the order should be delivered to my shipping address

    @CHK-07 @regression @bug @OBS-12
    Scenario: The shopper reviews the second line of the delivery address before paying
      Given I have entered my shipping address
      And I have entered my card
      When I review my order
      Then the delivery address should include its second line

    @CHK-08 @regression
    Scenario: The shopper reviews the payment method before paying
      Given I have entered my shipping address
      And I have entered my card
      When I review my order
      Then the order should be paid with my card
      And I should see "Billing address is the same as shipping address"

    @CHK-09 @regression
    Scenario: The shopper reviews a billing address different from the delivery one
      Given I have entered my shipping address
      And I have entered my card
      And I have entered a different billing address
      When I review my order
      Then the order should be billed to my billing address

    @CHK-10 @regression
    Scenario: A different billing address does not change the delivery address
      Given I have entered my shipping address
      And I have entered my card
      And I have entered a different billing address
      When I review my order
      Then the order should be delivered to my shipping address

    @CHK-11 @regression @negative
    Scenario: The shopper cannot go to payment without the required shipping details
      When I continue to payment
      Then I should be asked to "Enter a shipping address"
      And I should see the message "Please provide your full name." under my shipping "Full Name"
      And I should see the message "Please provide your address." under my shipping "Address Line 1"
      And I should see the message "Please provide your city." under my shipping "City"
      And I should see a message under my shipping "Zip Code"
      And I should see a message under my shipping "Country"

    @CHK-12 @regression
    Scenario: The shopper goes to payment without the optional shipping details
      Given I have filled in only the required shipping details
      When I continue to payment
      Then I should be asked to "Enter a payment method"

    @CHK-13 @regression @negative
    Scenario: The shopper cannot review the order without the payment details
      Given I have entered my shipping address
      When I review my order
      Then I should be asked to "Enter a payment method"
      And I should see the message "Value looks invalid." under my payment "Full Name"
      And I should see the message "Value looks invalid." under my payment "Expiration Date"
      And I should see the message "Value looks invalid." under my payment "Security Code"

    @CHK-14 @regression @negative @bug @OBS-14
    Scenario: The shopper is told that the card number is missing
      Given I have entered my shipping address
      And I have entered my card without its number
      When I review my order
      Then I should be asked to "Enter a payment method"
      And I should see the message "Value looks invalid." under my payment "Card Number"

    @CHK-15 @regression @negative
    Scenario: The shopper cannot review the order without the required billing details
      Given I have entered my shipping address
      And I have entered my card
      And I have asked for a different billing address without entering it
      When I review my order
      Then I should still be entering a different billing address
      And I should see the message "Please provide your full name." under my billing "Full Name"

    @CHK-16 @regression @bug @OBS-11
    Scenario: Checking out again with a different billing address does not change the delivery address
      Given I have entered my shipping address
      And I have entered my card
      And I have reviewed my order
      And I have gone back to the cart and started the checkout again
      And I have entered my shipping address
      And I have entered my card
      And I have entered a different billing address
      When I review my order
      Then the order should be delivered to my shipping address

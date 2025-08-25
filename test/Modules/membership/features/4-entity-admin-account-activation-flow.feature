@authentication @account-activation
Feature: Entity admin account activation
  As a newly appointed administrator of an approved organization
  I want to activate my account and set up my permanent credentials
  So that I can securely access the platform and perform my administrative duties

  Scenario: Logging in the first admin account As account Administrator for the entity
    Given I am on the JDXP login page
    When I enter the username and password using the first admin account saved in the JSON
    And I enter the password from the email
    And I click the "Sign In" button
    Then I should be asked to change my password
    When I enter and confirm a new password
    And I click the "Submit" button
    Then I should be logged in successfully
    When I select profile and click the "Log Out" button
    Then I should be redirected to the login page

  Scenario: Logging in the second admin account As account Administrator for the entity
    Given I am on the JDXP login page as account admin two
    When I enter the username using the second admin account saved in the JSON
    And I enter the password from the email
    And I click the "Sign In" button
    Then I should be asked to change my password
    When I enter and confirm a new password
    And I click the "Submit" button
    Then I should be logged in successfully
    When I select profile and click the "Log Out" button
    Then I should be redirected to the login page
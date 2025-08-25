@happy-path @jamaica @registration
  Feature: Membership: Platform Support Approval
  As Platform Support administering JDXP
  I want to approve membership requests so that valid entities can access the platform


    @platform-support-approval
    Scenario Outline: Platform Support approves the membership request
      Given I am on the JDXP login page as Platform Support
      When I log in using Platform Support credentials
      Then I should see the Platform Support dashboard

      When I click "Action Request" under Platform Support
      Then I should see the list of all membership requests

      # If a reference number is provided, use it directly
      # Otherwise, search for an unapproved application
      When I search for the membership request using reference number "<ReferenceNumber>"
      Then I should see the request with a "Submitted" status and other details

      When I click the "View" button for the membership request
      Then I should see a window displaying all the details of the request

      # Ensure admin emails exist in SMTP.dev before approval
      And I Should verify the admin emails are valid

      And I click the "Approval" tab in Platform Support
      Then I should see a list of all available functions
      When I select all functions to assign to the account
      And I click the "Approve Application" button as Platform Support
      And I click "Confirm" on the confirmation dialog

      Then the system should send an email with the password to the entity admin

      And I should be redirected back to the dashboard
      When I search again for the membership request
      Then I should see the status updated to "Approved"
      When I select profile and click the "Log Out" button
      Then I should be redirected to the login page after Platform Support logout

    Examples:
      | ReferenceNumber |
      |                 | # Leave empty to auto-find an unapproved application
      # | ZNPMYPRYER8ZST | # Uncomment and provide a specific reference number to use
/** Generated from: features\3-platform-support-approval-flow.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("Membership: Platform Support Approval", () => {

  test.describe("Platform Support approves the membership request", () => {

    test("Example #1", { tag: ["@happy-path", "@jamaica", "@registration", "@platform-support-approval"] }, async ({ Given, page, When, Then, And }) => {
      await Given("I am on the JDXP login page as Platform Support", null, { page });
      await When("I log in using Platform Support credentials", null, { page });
      await Then("I should see the Platform Support dashboard", null, { page });
      await When("I click \"Action Request\" under Platform Support", null, { page });
      await Then("I should see the list of all membership requests", null, { page });
      await When("I search for the membership request using reference number \"\"", null, { page });
      await Then("I should see the request with a \"Submitted\" status and other details", null, { page });
      await When("I click the \"View\" button for the membership request", null, { page });
      await Then("I should see a window displaying all the details of the request", null, { page });
      await And("I Should verify the admin emails are valid", null, { page });
      await And("I click the \"Approval\" tab in Platform Support", null, { page });
      await Then("I should see a list of all available functions", null, { page });
      await When("I select all functions to assign to the account", null, { page });
      await And("I click the \"Approve Application\" button as Platform Support", null, { page });
      await And("I click \"Confirm\" on the confirmation dialog", null, { page });
      await Then("the system should send an email with the password to the entity admin", null, { page });
      await And("I should be redirected back to the dashboard", null, { page });
      await When("I search again for the membership request", null, { page });
      await Then("I should see the status updated to \"Approved\"", null, { page });
      await When("I select profile and click the \"Log Out\" button", null, { page });
      await Then("I should be redirected to the login page after Platform Support logout", null, { page });
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\3-platform-support-approval-flow.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Platform Support approves the membership request|Example #1": {"pickleLocation":"43:7","tags":["@happy-path","@jamaica","@registration","@platform-support-approval"]},
};
/** Generated from: features\4-entity-admin-account-activation-flow.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("Entity admin account activation", () => {

  test("Logging in the first admin account As account Administrator for the entity", { tag: ["@authentication", "@account-activation"] }, async ({ Given, page, When, And, Then }) => {
    await Given("I am on the JDXP login page", null, { page });
    await When("I enter the username and password using the first admin account saved in the JSON", null, { page });
    await And("I enter the password from the email", null, { page });
    await And("I click the \"Sign In\" button", null, { page });
    await Then("I should be asked to change my password", null, { page });
    await When("I enter and confirm a new password", null, { page });
    await And("I click the \"Submit\" button", null, { page });
    await Then("I should be logged in successfully", null, { page });
    await When("I select profile and click the \"Log Out\" button", null, { page });
    await Then("I should be redirected to the login page", null, { page });
  });

  test("Logging in the second admin account As account Administrator for the entity", { tag: ["@authentication", "@account-activation"] }, async ({ Given, page, When, And, Then }) => {
    await Given("I am on the JDXP login page as account admin two", null, { page });
    await When("I enter the username using the second admin account saved in the JSON", null, { page });
    await And("I enter the password from the email", null, { page });
    await And("I click the \"Sign In\" button", null, { page });
    await Then("I should be asked to change my password", null, { page });
    await When("I enter and confirm a new password", null, { page });
    await And("I click the \"Submit\" button", null, { page });
    await Then("I should be logged in successfully", null, { page });
    await When("I select profile and click the \"Log Out\" button", null, { page });
    await Then("I should be redirected to the login page", null, { page });
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\4-entity-admin-account-activation-flow.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Logging in the first admin account As account Administrator for the entity": {"pickleLocation":"7:3","tags":["@authentication","@account-activation"]},
  "Logging in the second admin account As account Administrator for the entity": {"pickleLocation":"19:3","tags":["@authentication","@account-activation"]},
};
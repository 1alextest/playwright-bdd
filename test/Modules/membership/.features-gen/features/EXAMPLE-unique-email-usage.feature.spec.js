/** Generated from: features\EXAMPLE-unique-email-usage.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("EXAMPLE - Unique Email and UUID System Usage", () => {

  test.describe("Example usage of unique email system", () => {

    test("Example #1", { tag: ["@happy-path", "@foreign", "@registration", "@foreign-entity", "@company"] }, async ({ Given, page, When, Then, membershipAgreementPage, And, memberDetailsPage, entityType, userAccountsPage }) => {
      await Given("I am on the JDXP homepage", null, { page });
      await When("I click on \"Become a Member\" button on the Homepage", null, { page });
      await Then("I should see the membership agreement page", null, { membershipAgreementPage });
      await When("I accept the membership agreement", null, { membershipAgreementPage });
      await And("I choose \"235: USA\" as the Country of company registration", null, { membershipAgreementPage });
      await And("I click the Next button on the membership agreement page", null, { membershipAgreementPage });
      await Then("I should see the Member Details form", null, { memberDetailsPage });
      await When("I fill in the Member Details form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Company TRN"},{"value":"000065714"}]},{"cells":[{"value":"Branch Number"},{"value":"85"}]},{"cells":[{"value":"Full Name of Organization or Company"},{"value":"Global Tech Solutions"}]},{"cells":[{"value":"Abbreviated or Shortened Company Name"},{"value":"GTS[@Unique-abbrev]"}]},{"cells":[{"value":"Organization Type"},{"value":"1: COM"}]},{"cells":[{"value":"Classification"},{"value":"1: GOV"}]},{"cells":[{"value":"Office Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Office Phone #2"},{"value":"18764696830"}]},{"cells":[{"value":"Company Email"},{"value":"company[@Unique-email]"}]},{"cells":[{"value":"Membership Type"},{"value":"0: DCA"}]},{"cells":[{"value":"Registered Data Controller Certificate"},{"value":""}]},{"cells":[{"value":"Certificate Expiry Date"},{"value":""}]}]}}, { memberDetailsPage, entityType });
      await When("I fill in the first user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First Name"},{"value":"John"}]},{"cells":[{"value":"Last Name"},{"value":"Smith"}]},{"cells":[{"value":"Login Name"},{"value":"A1-UUID"}]},{"cells":[{"value":"Email Address"},{"value":"admin[@Unique-email]"}]},{"cells":[{"value":"Description"},{"value":"User 1 Description"}]}]}}, { userAccountsPage, entityType });
    });

    test("Example #2", { tag: ["@happy-path", "@foreign", "@registration", "@foreign-entity", "@company"] }, async ({ Given, page, When, Then, membershipAgreementPage, And, memberDetailsPage, entityType, userAccountsPage }) => {
      await Given("I am on the JDXP homepage", null, { page });
      await When("I click on \"Become a Member\" button on the Homepage", null, { page });
      await Then("I should see the membership agreement page", null, { membershipAgreementPage });
      await When("I accept the membership agreement", null, { membershipAgreementPage });
      await And("I choose \"235: USA\" as the Country of company registration", null, { membershipAgreementPage });
      await And("I click the Next button on the membership agreement page", null, { membershipAgreementPage });
      await Then("I should see the Member Details form", null, { memberDetailsPage });
      await When("I fill in the Member Details form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Company TRN"},{"value":"000065714"}]},{"cells":[{"value":"Branch Number"},{"value":"102"}]},{"cells":[{"value":"Full Name of Organization or Company"},{"value":"Innovative Systems"}]},{"cells":[{"value":"Abbreviated or Shortened Company Name"},{"value":"INN[@Unique-abbrev]"}]},{"cells":[{"value":"Organization Type"},{"value":"1: COM"}]},{"cells":[{"value":"Classification"},{"value":"1: GOV"}]},{"cells":[{"value":"Office Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Office Phone #2"},{"value":"18764696830"}]},{"cells":[{"value":"Company Email"},{"value":"contact[@Unique-email]"}]},{"cells":[{"value":"Membership Type"},{"value":"1: DSA"}]},{"cells":[{"value":"Registered Data Controller Certificate"},{"value":""}]},{"cells":[{"value":"Certificate Expiry Date"},{"value":""}]}]}}, { memberDetailsPage, entityType });
      await When("I fill in the first user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First Name"},{"value":"Jane"}]},{"cells":[{"value":"Last Name"},{"value":"Doe"}]},{"cells":[{"value":"Login Name"},{"value":"A2-UUID"}]},{"cells":[{"value":"Email Address"},{"value":"user[@Unique-email]"}]},{"cells":[{"value":"Description"},{"value":"User 1 Description"}]}]}}, { userAccountsPage, entityType });
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\EXAMPLE-unique-email-usage.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Example usage of unique email system|Example #1": {"pickleLocation":"47:7","tags":["@happy-path","@foreign","@registration","@foreign-entity","@company"]},
  "Example usage of unique email system|Example #2": {"pickleLocation":"50:7","tags":["@happy-path","@foreign","@registration","@foreign-entity","@company"]},
};
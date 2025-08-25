/** Generated from: features\1-local-entity-registration-flow-complete.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("Membership: Entity Registration (Local Entity)", () => {

  test.describe("Complete membership registration as a Local entity", () => {

    test("Example #1", { tag: ["@happy-path", "@local", "@registration", "@local-entity", "@company"] }, async ({ Given, page, When, Then, membershipAgreementPage, And, memberDetailsPage, entityType, primaryContactPage, companyRepresentativePage, userAccountsPage, dataProtectionPage, reviewSubmitPage }) => {
      await Given("I am on the JDXP homepage", null, { page });
      await When("I navigate to the Membership Request form", null, { page });
      await Then("I should see the membership agreement page", null, { membershipAgreementPage });
      await When("I accept the membership agreement", null, { membershipAgreementPage });
      await And("I choose \"111: JAM\" as the Country of company registration", null, { membershipAgreementPage });
      await And("I click the Next button on the membership agreement page", null, { membershipAgreementPage });
      await Then("I should see the Member Details form", null, { memberDetailsPage });
      await When("I fill in the Member Details form with:", {"dataTable":{"rows":[{"cells":[{"value":"Company TRN"},{"value":"1234566789"}]},{"cells":[{"value":"Branch Number"},{"value":"1"}]},{"cells":[{"value":"Full Name of Organization or Company"},{"value":"Jamaica Trendings"}]},{"cells":[{"value":"Abbreviated or Shortened Company Name"},{"value":"JT"}]},{"cells":[{"value":"Organization Type"},{"value":"1: COM"}]},{"cells":[{"value":"Classification"},{"value":"1: GOV"}]},{"cells":[{"value":"Office Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Office Phone #2"},{"value":"18764696830"}]},{"cells":[{"value":"Company Email"},{"value":"test@example.com"}]},{"cells":[{"value":"Membership Type"},{"value":"0: DCA"}]},{"cells":[{"value":"Registered Data Controller Certificate"},{"value":"123456"}]},{"cells":[{"value":"Certificate Expiry Date"},{"value":"2025-07-10"}]},{"cells":[{"value":"Primary Country"},{"value":"111: JAM"}]},{"cells":[{"value":"Primary State/Outlying Area/District"},{"value":"5: 02"}]},{"cells":[{"value":"Primary Street Number"},{"value":"11"}]},{"cells":[{"value":"Primary Street Name"},{"value":"Freedom Street"}]},{"cells":[{"value":"Primary Apartment/Suite/Location Name"},{"value":"11B"}]},{"cells":[{"value":"Primary City/Town"},{"value":"Kingston"}]},{"cells":[{"value":"Primary Postal/Zip Code"},{"value":"00000"}]},{"cells":[{"value":"Primary PO Box Number"},{"value":"000000"}]},{"cells":[{"value":"Primary Post Office/Postal Region"},{"value":"Kingston"}]},{"cells":[{"value":"Same as Primary Place of Business"},{"value":"false"}]},{"cells":[{"value":"Mailing Country"},{"value":"111: JAM"}]},{"cells":[{"value":"Mailing State/Outlying Area/District"},{"value":"5: 02"}]},{"cells":[{"value":"Mailing Street Number"},{"value":"23"}]},{"cells":[{"value":"Mailing Street Name"},{"value":"old hope Rd"}]},{"cells":[{"value":"Mailing Apartment/Suite/Location Name"},{"value":"58"}]},{"cells":[{"value":"Mailing City/Town"},{"value":"Kingston"}]},{"cells":[{"value":"Mailing Postal/Zip Code"},{"value":"00000"}]},{"cells":[{"value":"Mailing PO Box Number"},{"value":"000000"}]},{"cells":[{"value":"Mailing Post Office/Postal Region"},{"value":"Kingston"}]}]}}, { memberDetailsPage, entityType });
      await And("I click the Next button on the Member Details form", null, { memberDetailsPage });
      await Then("I should see the Primary Contact form", null, { primaryContactPage });
      await When("I fill in the Primary Contact form with:", {"dataTable":{"rows":[{"cells":[{"value":"Last Name"},{"value":"Smith"}]},{"cells":[{"value":"First Name"},{"value":"John"}]},{"cells":[{"value":"Middle Name"},{"value":"Michael"}]},{"cells":[{"value":"Email Address"},{"value":"john.smith@test.com"}]},{"cells":[{"value":"Mobile Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Office Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"IT Manager"}]},{"cells":[{"value":"ID Document"},{"value":"0: PPT"}]},{"cells":[{"value":"Country of Issue"},{"value":"111: JAM"}]},{"cells":[{"value":"ID Number"},{"value":"A1234567"}]},{"cells":[{"value":"Expiry Date"},{"value":"2030-07-17"}]},{"cells":[{"value":"Same as Primary Place of Business"},{"value":"false"}]},{"cells":[{"value":"Country"},{"value":"111: JAM"}]},{"cells":[{"value":"Region/State/Province"},{"value":"5: 02"}]},{"cells":[{"value":"Street Number"},{"value":"102"}]},{"cells":[{"value":"Street Name"},{"value":"Rose Street"}]},{"cells":[{"value":"Apartment/Suite/Location Name"},{"value":"9B"}]},{"cells":[{"value":"City/Town"},{"value":"Kingston"}]},{"cells":[{"value":"Postal/Zip Code"},{"value":"00000"}]},{"cells":[{"value":"PO Box Number"},{"value":"000000"}]},{"cells":[{"value":"Post Office/Postal Region"},{"value":"Kingston"}]}]}}, { primaryContactPage, entityType });
      await And("I click the Next button on the Primary Contact form", null, { primaryContactPage });
      await Then("I should see the Company Representative form", null, { companyRepresentativePage });
      await When("I fill in the Company Representative form with:", {"dataTable":{"rows":[{"cells":[{"value":"Last Name"},{"value":"Johnson"}]},{"cells":[{"value":"First Name"},{"value":"Betty"}]},{"cells":[{"value":"Middle Name"},{"value":"Samuels"}]},{"cells":[{"value":"Email Address"},{"value":"betty.johnson@test.com"}]},{"cells":[{"value":"Mobile Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Office Phone"},{"value":"18764696830"}]},{"cells":[{"value":"Job Title"},{"value":"Manager"}]},{"cells":[{"value":"ID Document"},{"value":"0: PPT"}]},{"cells":[{"value":"ID Number"},{"value":"A1111111"}]},{"cells":[{"value":"Expiry Date"},{"value":"2030-07-31"}]},{"cells":[{"value":"Country of Issue"},{"value":"111: JAM"}]},{"cells":[{"value":"Country"},{"value":"111: JAM"}]},{"cells":[{"value":"Region/State/Province"},{"value":"5: 02"}]},{"cells":[{"value":"Street Number"},{"value":"23"}]},{"cells":[{"value":"Street Name"},{"value":"old hope Rd"}]},{"cells":[{"value":"Apartment/Suite/Location Name"},{"value":"58"}]},{"cells":[{"value":"City/Town"},{"value":"Kingston"}]},{"cells":[{"value":"Postal/Zip Code"},{"value":"00000"}]},{"cells":[{"value":"PO Box Number"},{"value":"000000"}]},{"cells":[{"value":"Post Office/Region"},{"value":"Kingston"}]}]}}, { companyRepresentativePage, entityType });
      await And("I click the Next button on the Company Representative form", null, { companyRepresentativePage });
      await Then("I should see the User Accounts form", null, { userAccountsPage });
      await When("I create multiple user accounts:", {"dataTable":{"rows":[{"cells":[{"value":"Last Name"},{"value":"First Name"},{"value":"Middle Name"},{"value":"Email"},{"value":"Mobile Phone"},{"value":"Role"},{"value":"ID Document"},{"value":"ID Number"}]},{"cells":[{"value":"Downey"},{"value":"Patrick"},{"value":""},{"value":"patrick@test.com"},{"value":"18764696830"},{"value":"Admin"},{"value":"PPT"},{"value":"A1234567"}]},{"cells":[{"value":"Bright"},{"value":"Bobby"},{"value":""},{"value":"bobby@test.com"},{"value":"18764696830"},{"value":"User"},{"value":"PPT"},{"value":"A1234568"}]},{"cells":[{"value":"Cooper"},{"value":"Alice"},{"value":""},{"value":""},{"value":"18764696830"},{"value":"User"},{"value":"PPT"},{"value":"A1234569"}]}]}}, { userAccountsPage, entityType });
      await And("I click the Next button on the User Accounts form", null, { userAccountsPage });
      await Then("I should see the Data Protection form", null, { dataProtectionPage });
      await When("I fill in the Data Protection form with:", {"dataTable":{"rows":[{"cells":[{"value":"Membership Type"},{"value":"Data Consumer and Custodian"}]},{"cells":[{"value":"Data Protection Officer"},{"value":"Jane Foster"}]},{"cells":[{"value":"DPO Email"},{"value":"jane.foster@test.com"}]},{"cells":[{"value":"DPO Phone"},{"value":"18764696830"}]}]}}, { dataProtectionPage, entityType });
      await And("I accept all data protection terms", null, { dataProtectionPage });
      await And("I click the Next button on the Data Protection form", null, { dataProtectionPage });
      await Then("I should see the Review & Submit page", null, { reviewSubmitPage });
      await When("I complete the review and submit", null, { reviewSubmitPage });
      await Then("I should see the submission confirmation", null, { reviewSubmitPage, entityType });
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\1-local-entity-registration-flow-complete.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Complete membership registration as a Local entity|Example #1": {"pickleLocation":"130:7","tags":["@happy-path","@local","@registration","@local-entity","@company"]},
};
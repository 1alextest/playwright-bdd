/** Generated from: features\1-local-entity-registration-flow-required-only.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("Membership: Entity Registration", () => {

  test("Complete membership registration as a Local entity", { tag: ["@happy-path", "@jamaica", "@registration", "@local-entity", "@government"] }, async ({ Given, page, When, Then, membershipAgreementPage, And, memberDetailsPage, entityType, primaryContactPage, companyRepresentativePage, userAccountsPage, dataProtectionPage, reviewSubmitPage }) => {
    await Given("I am on the JDXP homepage", null, { page });
    await When("I click on \"Become a Member\" button on the Homepage", null, { page });
    await Then("I should see the membership agreement page", null, { membershipAgreementPage });
    await When("I accept the membership agreement", null, { membershipAgreementPage });
    await And("I choose \"Jamaica\" as the Country of company registration", null, { membershipAgreementPage });
    await And("I click the Next button on the membership agreement page", null, { membershipAgreementPage });
    await Then("I should see the company details form", null, { memberDetailsPage });
    await When("I fill in the company details form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Company TRN"},{"value":"000065714"}]},{"cells":[{"value":"Branch Number"},{"value":"6"}]},{"cells":[{"value":"Company Registration Number"},{"value":"98912"}]},{"cells":[{"value":"Full Name of Organization or Company"},{"value":"ALBION SEVENTH DAY ADVENTIST CHURCH st james"}]},{"cells":[{"value":"Abbreviated or Shortened Company Name"},{"value":"ASDAC"}]},{"cells":[{"value":"Organization Type"},{"value":"4: PUB"}]},{"cells":[{"value":"Classification"},{"value":"1: GOV"}]},{"cells":[{"value":"Office Phone"},{"value":"18764764663"}]},{"cells":[{"value":"Office Phone #2"},{"value":"18764764663"}]},{"cells":[{"value":"Company Email"},{"value":"test@example.com"}]},{"cells":[{"value":"Membership Type"},{"value":"0: DCA"}]},{"cells":[{"value":"Country"},{"value":"111: JAM"}]},{"cells":[{"value":"Parish"},{"value":"2: 01"}]},{"cells":[{"value":"Street Number"},{"value":"10"}]},{"cells":[{"value":"Street Name"},{"value":"Main Street"}]},{"cells":[{"value":"(Apt/House Number, Scheme Name) / Location Name"},{"value":"Suite 200"}]},{"cells":[{"value":"City/Town/Community"},{"value":"Kingston"}]},{"cells":[{"value":"PO Box Number"},{"value":"123456"}]},{"cells":[{"value":"Post Office/Postal Region"},{"value":"Central Kingston"}]},{"cells":[{"value":"Same as Primary Place of Business"},{"value":"true"}]}]}}, { memberDetailsPage, entityType });
    await And("I click the Next button on the company details page", null, { memberDetailsPage });
    await Then("I should see the primary contact form", null, { primaryContactPage });
    await When("I fill in the Primary Contact form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Last Name"},{"value":"Smith"}]},{"cells":[{"value":"First Name"},{"value":"John"}]},{"cells":[{"value":"Middle Name"},{"value":"David"}]},{"cells":[{"value":"Email Address"},{"value":"test@example.com"}]},{"cells":[{"value":"Mobile phone"},{"value":"18764669001"}]},{"cells":[{"value":"Office Phone"},{"value":"17681114141"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"IT Manager"}]},{"cells":[{"value":"ID Document"},{"value":"0: PPT"}]},{"cells":[{"value":"ID Number"},{"value":"A1234567"}]},{"cells":[{"value":"Expiry date"},{"value":"2030-11-25"}]},{"cells":[{"value":"Country of Issue"},{"value":"111: JAM"}]},{"cells":[{"value":"Same as Primary Place of Business"},{"value":"true"}]}]}}, { primaryContactPage, entityType });
    await And("I click the Next button on the company details page", null, { memberDetailsPage });
    await Then("I should see the company representative form", null, { companyRepresentativePage });
    await When("I fill in the Company Representative form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Last Name"},{"value":"Johnson"}]},{"cells":[{"value":"First Name"},{"value":"Maria"}]},{"cells":[{"value":"Middle Name"},{"value":"Elizabeth"}]},{"cells":[{"value":"Email Address"},{"value":"<CompanyRepEmail>"}]},{"cells":[{"value":"Mobile phone"},{"value":"18762224444"}]},{"cells":[{"value":"Office Phone"},{"value":"18761234566"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"DEV"}]},{"cells":[{"value":"ID Document"},{"value":"0: PPT"}]},{"cells":[{"value":"ID Number"},{"value":"A1233457"}]},{"cells":[{"value":"Expiry date"},{"value":"2027-06-30"}]},{"cells":[{"value":"Country of Issue"},{"value":"111: JAM"}]},{"cells":[{"value":"Same as Primary Place of Business"},{"value":"true"}]}]}}, { companyRepresentativePage, entityType });
    await And("I click the Next button on the company representative page", null, { companyRepresentativePage });
    await Then("I should see the user accounts form", null, { userAccountsPage });
    await When("I fill in the first user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First name"},{"value":"Alex"}]},{"cells":[{"value":"Last name"},{"value":"Downer"}]},{"cells":[{"value":"Login name"},{"value":"A1_${timestamp_id}"}]},{"cells":[{"value":"Email Address"},{"value":"<firstAdminEmail>"}]},{"cells":[{"value":"Description"},{"value":"Admin #1"}]}]}}, { userAccountsPage, entityType });
    await And("I fill in the second user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First name"},{"value":"Alex"}]},{"cells":[{"value":"Last name"},{"value":"Downer"}]},{"cells":[{"value":"Login name"},{"value":"A2_${timestamp_id}"}]},{"cells":[{"value":"Email Address"},{"value":"<secondAdminEmail>"}]},{"cells":[{"value":"Description"},{"value":"Admin #2"}]}]}}, { userAccountsPage, entityType });
    await And("I click the Next button on the user account details page", null, { userAccountsPage });
    await Then("I should see the data protection information form", null, { dataProtectionPage });
    await When("I select \"We do not have a data protection officer in house\"", null, { dataProtectionPage });
    await And("I click the Next button on the data protection information page", null, { dataProtectionPage });
    await Then("I should see the review and submit page", null, { reviewSubmitPage });
    await When("I check the certification checkbox", null, { reviewSubmitPage });
    await And("I click the Submit button", null, { reviewSubmitPage });
    await Then("I should see a membership request submitted page titled \"Membership Request Submitted\"", null, { page });
    await And("I should see a confirmation message containing \"Your request JDXP membership has been received. The reference number for your submission is presented below.\"", null, { page });
    await Then("I should see a reference number displayed", null, { page });
    await And("I should receive an email with my reference number");
    await And("the email reference number should match the displayed reference number", null, { page });
    await Then("the status of the request should be \"SUBMITTED\"", null, { page });
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\1-local-entity-registration-flow-required-only.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Complete membership registration as a Local entity": {"pickleLocation":"117:7","tags":["@happy-path","@jamaica","@registration","@local-entity","@government"],"ownTags":["@government","@local-entity"]},
};
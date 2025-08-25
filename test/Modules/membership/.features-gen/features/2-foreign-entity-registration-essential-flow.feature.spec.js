/** Generated from: features\2-foreign-entity-registration-essential-flow.feature */
import { test } from "../../fixtures/membership.fixtures.ts";

test.describe("Membership: Entity Registration (Foreign Entity)", () => {

  test.describe("Complete membership registration as a Foreign entity", () => {

    test("Example #1", { tag: ["@happy-path", "@foreign", "@registration", "@foreign-entity", "@company"] }, async ({ Given, page, When, Then, membershipAgreementPage, And, memberDetailsPage, entityType, companyRegistrationPage, primaryContactPage, localRepresentativePage, companyRepresentativePage, userAccountsPage, dataProtectionPage, reviewSubmitPage }) => {
      await Given("I am on the JDXP homepage", null, { page });
      await When("I click on \"Become a Member\" button on the Homepage", null, { page });
      await Then("I should see the membership agreement page", null, { membershipAgreementPage });
      await When("I accept the membership agreement", null, { membershipAgreementPage });
      await And("I choose \"40: CAN\" as the Country of company registration", null, { membershipAgreementPage });
      await And("I click the Next button on the membership agreement page", null, { membershipAgreementPage });
      await Then("I should see the Member Details form", null, { memberDetailsPage });
      await When("I fill in the Member Details form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Company TRN"},{"value":"000065714"}]},{"cells":[{"value":"Branch Number"},{"value":"50"}]},{"cells":[{"value":"Full Name of Organization or Company"},{"value":"Canadian Tech Corp"}]},{"cells":[{"value":"Abbreviated or Shortened Company Name"},{"value":"CT0050"}]},{"cells":[{"value":"Organization Type"},{"value":"1: COM"}]},{"cells":[{"value":"Classification"},{"value":"2: PRI"}]},{"cells":[{"value":"Office Phone"},{"value":"14165551234"}]},{"cells":[{"value":"Office Phone #2"},{"value":"14165551235"}]},{"cells":[{"value":"Company Email"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Membership Type"},{"value":"0: DCA"}]},{"cells":[{"value":"Registered Data Controller Certificate"},{"value":"456789"}]},{"cells":[{"value":"Certificate Expiry Date"},{"value":"2030-06-30"}]},{"cells":[{"value":"Primary Country"},{"value":"40: CAN"}]},{"cells":[{"value":"Primary State/Outlying Area/District"},{"value":"6: ON"}]},{"cells":[{"value":"Primary Street Number"},{"value":"123"}]},{"cells":[{"value":"Primary Street Name"},{"value":"Bay Street"}]},{"cells":[{"value":"Primary Apartment/Suite/Location Name"},{"value":"Suite 400"}]},{"cells":[{"value":"Primary City/Town"},{"value":"Toronto"}]},{"cells":[{"value":"Primary Postal/Zip Code"},{"value":"M5H2Y4"}]},{"cells":[{"value":"Primary PO Box Number"},{"value":""}]},{"cells":[{"value":"Primary Post Office/Postal Region"},{"value":"Toronto"}]},{"cells":[{"value":"Same as Primary Place of Business Member Details"},{"value":"true"}]}]}}, { memberDetailsPage, entityType });
      await And("I click the Next button on the Member Details form", null, { memberDetailsPage });
      await Then("I should see the Company Registration form", null, { companyRegistrationPage });
      await When("I fill in the Company Registration form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Company Registration Number"},{"value":"98765"}]},{"cells":[{"value":"Date of Incorporation"},{"value":"2019-03-15"}]},{"cells":[{"value":"Name of Registration Authority"},{"value":"Corporations Canada"}]},{"cells":[{"value":"Website of Registration Authority"},{"value":"canada.ca"}]},{"cells":[{"value":"State/Outlying area/District of Incorporation"},{"value":"6: ON"}]},{"cells":[{"value":"Country"},{"value":"40: CAN"}]},{"cells":[{"value":"Region/State/Province"},{"value":"6: ON"}]},{"cells":[{"value":"Street Number"},{"value":"789"}]},{"cells":[{"value":"Street Name"},{"value":"Queen Street"}]},{"cells":[{"value":"Apartment/Suite/Location Name"},{"value":"Floor 5"}]},{"cells":[{"value":"City/Town"},{"value":"Toronto"}]},{"cells":[{"value":"Postal/Zip Code"},{"value":"M5V3A8"}]},{"cells":[{"value":"PO Box Number"},{"value":""}]},{"cells":[{"value":"Post Office/Postal Region"},{"value":"Toronto"}]}]}}, { companyRegistrationPage, entityType });
      await And("I click the Next button on the Company Registration form", null, { companyRegistrationPage });
      await Then("I should see the primary contact form", null, { primaryContactPage });
      await When("I fill in the Primary Contact form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Last Name"},{"value":"Wilson"}]},{"cells":[{"value":"First Name"},{"value":"Sarah"}]},{"cells":[{"value":"Middle Name"},{"value":"Jane"}]},{"cells":[{"value":"Email Address"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Mobile Phone"},{"value":"14165552345"}]},{"cells":[{"value":"Office Phone"},{"value":"14165552346"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"Director"}]},{"cells":[{"value":"ID Document"},{"value":"2: DL"}]},{"cells":[{"value":"Country of Issue"},{"value":"40: CAN"}]},{"cells":[{"value":"ID Number"},{"value":"D123456789"}]},{"cells":[{"value":"Expiry Date"},{"value":"2028-12-31"}]}]}}, { primaryContactPage, entityType });
      await And("I click the Next button on the primary contact page", null, { primaryContactPage });
      await Then("I should see the Local Representative form", null, { localRepresentativePage });
      await When("I fill in the Local Representative form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Last Name"},{"value":"Thompson"}]},{"cells":[{"value":"First Name"},{"value":"Michael"}]},{"cells":[{"value":"Middle Name"},{"value":"David"}]},{"cells":[{"value":"Email Address"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Mobile Phone"},{"value":"14165553456"}]},{"cells":[{"value":"Office Phone"},{"value":"14165553457"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"Manager"}]},{"cells":[{"value":"ID Document"},{"value":"2: DL"}]},{"cells":[{"value":"ID Number"},{"value":"D987654321"}]},{"cells":[{"value":"Expiry Date"},{"value":"2029-06-30"}]},{"cells":[{"value":"Country of Issue"},{"value":"40: CAN"}]},{"cells":[{"value":"Country"},{"value":"40: JAM"}]},{"cells":[{"value":"Parish"},{"value":"5: 02"}]},{"cells":[{"value":"Street Number"},{"value":"321"}]},{"cells":[{"value":"Street Name"},{"value":"Front Street"}]},{"cells":[{"value":"Apartment/Suite"},{"value":"Suite 100"}]},{"cells":[{"value":"City/Town"},{"value":"Kingston"}]},{"cells":[{"value":"Postal/Zip Code"},{"value":"12345"}]},{"cells":[{"value":"PO Box Number"},{"value":""}]},{"cells":[{"value":"Post Office/Region"},{"value":"Kingston"}]}]}}, { localRepresentativePage, entityType });
      await And("I click the Next button on the Local Representative form", null, { localRepresentativePage });
      await Then("I should see the company representative form", null, { companyRepresentativePage });
      await When("I fill in the Company Representative form with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"Last Name"},{"value":"Davis"}]},{"cells":[{"value":"First Name"},{"value":"Jennifer"}]},{"cells":[{"value":"Middle Name"},{"value":"Marie"}]},{"cells":[{"value":"Email Address"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Mobile Phone"},{"value":"14165554567"}]},{"cells":[{"value":"Office Phone"},{"value":"14165554568"}]},{"cells":[{"value":"Capacity/Job Title"},{"value":"VP Operations"}]},{"cells":[{"value":"ID Document"},{"value":"2: DL"}]},{"cells":[{"value":"ID Number"},{"value":"D456789123"}]},{"cells":[{"value":"Expiry Date"},{"value":"2030-03-31"}]},{"cells":[{"value":"Country of Issue"},{"value":"40: CAN"}]},{"cells":[{"value":"Same as Primary Place of Company Representative"},{"value":"true"}]}]}}, { companyRepresentativePage, entityType });
      await And("I click the Next button on the company representative page", null, { companyRepresentativePage });
      await Then("I should see the user accounts form", null, { userAccountsPage });
      await When("I fill in the first user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First Name"},{"value":"Admin1"}]},{"cells":[{"value":"Last Name"},{"value":"User1"}]},{"cells":[{"value":"Login Name"},{"value":"CAN1_123456"}]},{"cells":[{"value":"Email Address"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Description"},{"value":"User 1 Description"}]}]}}, { userAccountsPage, entityType });
      await And("I fill in the second user account details with:", {"dataTable":{"rows":[{"cells":[{"value":"Field"},{"value":"Value"}]},{"cells":[{"value":"First Name"},{"value":"Admin2"}]},{"cells":[{"value":"Last Name"},{"value":"User2"}]},{"cells":[{"value":"Login Name"},{"value":"CAN2_123456"}]},{"cells":[{"value":"Email Address"},{"value":"[@Unique-email]"}]},{"cells":[{"value":"Description"},{"value":"User 2 Description"}]}]}}, { userAccountsPage, entityType });
      await And("I click the Next button on the user account details page", null, { userAccountsPage });
      await Then("I should see the data protection information form", null, { dataProtectionPage });
      await When("I select \"No we do not\"", null, { dataProtectionPage });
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

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features\\2-foreign-entity-registration-essential-flow.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Complete membership registration as a Foreign entity|Example #1": {"pickleLocation":"235:1","tags":["@happy-path","@foreign","@registration","@foreign-entity","@company"]},
};
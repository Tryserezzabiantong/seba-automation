const { I } = inject();
const homePage = require('../pages/HomePage.js');

// Background step - runs before each scenario
Given('I am on the homepage', () => {
 I.amOnPage(homePage.url);
 I.wait(3);
 I.acceptCookies();
 I.waitForElement('body', 10); // Wait for page to load
});

//Scenario: Verify Homepage Title and Basic Elements
//@tes_1
// Wait step with parameter
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});

// Title verification
Then('I should see the page title', () => {
 I.seeInTitle(homePage.header.title);
 I.wait(3);
});


Then('I should see the main navigation menu', () => {
 I.seeElement('nav');
 I.wait(3);
});

Then('I should see the company logo', () => {
 I.seeElement(homePage.header.logo);
});

// Text content verification
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});

//Scenario: Verify Homepage Content and Links
Then('I should see the button with text "PRODUKTE"', () => {
 I.seeElement(homePage.header.titleProduct);
 I.see('PRODUKTE', homePage.header.titleProduct);
 I.wait(2);
});
Then('I should see the button with text "SERVICE"', () => {
 I.seeElement(homePage.header.titleService);
 I.see('Service', homePage.header.titleService);
 I.wait(2);
});
Then('I should see the button with text "VERANSTALTUNGEN & MESSEN"', () => {
 I.seeElement(homePage.header.titleEventsandTradeFairs);
 I.see('Veranstaltungen & Messen', homePage.header.titleEventsandTradeFairs);
 I.wait(2);
});
Then('I should see the button with text "PROJEKTE"', () => {
 I.seeElement(homePage.header.titleProject);
 I.see('Projekte', homePage.header.titleProject);
 I.wait(2);
});
Then('I should see the button with text "NEWS"', () => {
 I.seeElement(homePage.header.titleNews);
 I.see('News', homePage.header.titleNews);
 I.wait(2);
});
Then('I should see the button with text "ÜBER UNS"', () => {
 I.seeElement(homePage.header.titleAboutUs);
 I.see('ÜBER UNS', homePage.header.titleAboutUs);
 I.wait(2);
});
Then('I should see the button with text "JOB & KARRIERE"', () => {
 I.seeElement(homePage.header.titleJobsandCarrier);
 I.see('Jobs & Karriere', homePage.header.titleJobsandCarrier);
 I.wait(2);
});
Then('I should see the button with text "DOWNLOADS"', () => {
 I.seeElement(homePage.header.titleDownloads);
 I.see('Downloads', homePage.header.titleDownloads);
 I.wait(2);
});
Then('I should see the footer information', async () => {
 await I.scrollPageToBottom(5);
 I.wait(3);
 I.seeElement(homePage.footer.footerWrapper, 5);
 I.wait(1);
 console.log('check footer');
 I.seeElement(homePage.footer.titlePrivacyPolicy, 5);
 I.see('Datenschutz', homePage.footer.titlePrivacyPolicy);
 I.seeElement(homePage.footer.titleLegalNotice, 5);

 I.see('Impressum', homePage.footer.titleLegalNotice);
 I.seeElement(homePage.footer.tilteGeneralTerms, 5);
 I.see('AGB', homePage.footer.tilteGeneralTerms);
 I.seeElement(homePage.footer.titleContact, 5);
 I.see('Kontakt', homePage.footer.titleContact);
 I.wait(2);
 I.scrollTo(homePage.header.titleProduct);
 I.wait(2);
 I.saveScreenshot(`homepage.png`);
});

//test_2
//Scenario: Verify and Validate Menu PRODUKTE
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});

Then('I should see the button with text "PRODUKTE"', () => {
 I.seeElement(homePage.header.titleProduct);
 I.wait(2);
});

When('I click the products menu and navigate to all product', async () => {
 const productButtonLocator = (homePage.navigation.productsLink);
 const currentClass = await I.grabAttributeFrom(productButtonLocator, 'class');
 // if the menu is not open, click the "Produkte" button
 if (currentClass && currentClass.includes('product_box_closed')) {
  I.click(productButtonLocator);
  // wait for the class to change to "product_box_opened"
  I.waitForElement(`${homePage.navigation.productsLink}.product_box_opened`);
 }

 // click the "Alle Produkte" button
 I.wait(3); //wait for slideshow
 I.forceClick('Alle Produkte');
 I.wait(3);
});

Then('I verify page "PRODUCTE" menu', () => {
 I.seeInCurrentUrl(homePage.urlProduct);
 I.see('Grundwasser');
 I.wait(5);
 I.saveScreenshot(`product_page.png`);
});

//@test_3
//Scenario: Verify and Validate Menu SERVICE
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "SERVICE"', () => {
 I.seeElement(homePage.header.titleService);
 I.see('SERVICE', homePage.header.titleService);
 I.wait(1);
});

When('I click the button "SERVICE"', () => {
 I.click(homePage.header.titleService);
 I.wait(3);
});

Then('I direct to page "SERVICE" menu', () => {
 I.seeInCurrentUrl(homePage.urlService);
 I.see('Service');
 I.wait(2);
 I.saveScreenshot(`service_page.png`);
});

//@test_4
//Scenario: Verify and Validate Menu VERANSTALTUNGEN & MESSEN
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});

Then('I should see the button with text "VERANSTALTUNGEN & MESSEN"', () => {
 I.seeElement(homePage.header.titleEventsandTradeFairs);
 I.see('Veranstaltungen & Messen', homePage.header.titleEventsandTradeFairs);
 I.wait(1);
});

When('I click the button "VERANSTALTUNGEN & MESSEN"', () => {
 I.click(homePage.header.titleEventsandTradeFairs);
 I.wait(3);
});

Then('I direct to page "VERANSTALTUNGEN & MESSEN" menu', () => {
 I.seeInCurrentUrl(homePage.urlEvents);
 I.see('Veranstaltungen & Messen');
 I.wait(2);
});

Then('I should see events and trade fairs content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`events_page.png`);
});

//@test_5
//Scenario: Verify and Validate Menu PROJEKTE
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "PROJEKTE"', () => {
 I.seeElement(homePage.header.titleProject);
 I.see('PROJEKTE', homePage.header.titleProject);
 I.wait(1);
});

When('I click the button "PROJEKTE"', () => {
 I.click(homePage.header.titleProject);
 I.wait(3);
});

Then('I direct to page "PROJEKTE" menu', () => {
 I.seeInCurrentUrl(homePage.urlProject);
 I.see('Projekte');
 I.wait(2);
 I.saveScreenshot(`project_page.png`);
});

Then('I should see projects content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`project_page.png`);
});

//@test_6
//Scenario: Verify and Validate Menu NEWS
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "NEWS"', () => {
 I.seeElement(homePage.header.titleNews);
 I.see('NEWS', homePage.header.titleNews);
 I.wait(1);
});

When('I click the button "NEWS"', () => {
 I.click(homePage.header.titleNews);
 I.wait(3);
});

Then('I direct to page "NEWS" menu', () => {
 I.seeInCurrentUrl(homePage.urlNews);
 I.see('News');
 I.wait(2);
 I.saveScreenshot(`news_page.png`);
});

Then('I should see news content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`news_page.png`);
});

//@test_7
//Scenario: Verify and Validate Menu ÜBER UNS
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "ÜBER UNS"', () => {
 I.seeElement(homePage.header.titleAboutUs);
 I.see('ÜBER UNS', homePage.header.titleAboutUs);
 I.wait(1);
});

When('I click the button "ÜBER UNS"', () => {
 I.click(homePage.header.titleAboutUs);
 I.wait(3);
});

Then('I direct to page "ÜBER UNS" menu', () => {
 I.seeInCurrentUrl(homePage.urlAboutUs);
 I.see('Über uns');
 I.wait(2);
 I.saveScreenshot(`about_us_page.png`);
});

Then('I should see about us content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`about_us_page.png`);
});

//@test_8
//Scenario: Verify and Validate Menu JOBS & KARRIERE
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "JOBS & KARRIERE"', () => {
 I.seeElement(homePage.header.titleJobsandCarrier);
 I.see('JOBS & KARRIERE', homePage.header.titleJobsandCarrier);
 I.wait(1);
});

When('I click the button "JOBS & KARRIERE"', () => {
 I.click(homePage.header.titleJobsandCarrier);
 I.wait(3);
});

Then('I direct to page "JOBS & KARRIERE" menu', () => {
 I.seeInCurrentUrl(homePage.urlJobsandCarrier);
 I.see('Jobs & Karriere');
 I.wait(2);
 I.saveScreenshot(`jobs_and_career_page.png`);
});

Then('I should see jobs and career content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`jobs_and_career_page.png`);
});

//@test_9
//Scenario: Verify and Validate Menu DOWNLOADS
When('I wait for {int} seconds', (seconds) => {
 I.wait(seconds);
});
Then('I should see the button with text "DOWNLOADS"', () => {
 I.seeElement(homePage.header.titleDownloads);
 I.see('DOWNLOADS', homePage.header.titleDownloads);
 I.wait(1);
});

When('I click the button "DOWNLOADS"', () => {
 I.click(homePage.header.titleDownloads);
 I.wait(3);
});

Then('I direct to page "DOWNLOADS" menu', () => {
 I.seeInCurrentUrl(homePage.urlDownloads);
 I.see('Downloads');
 I.wait(2);
 I.saveScreenshot(`downloads_page.png`);
});

Then('I should see downloads content', () => {
 I.seeElement('body');
 I.wait(2);
 I.saveScreenshot(`downloads_page.png`);
});  

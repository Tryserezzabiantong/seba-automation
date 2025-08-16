@tes_SebaWebsite
Feature: SEBA Hydrometrie Homepage Verification
    As a user visiting the SEBA Hydrometrie website
    I want to verify that the homepage loads correctly
    So that I can access the company information and products

    Background:
        Given I am on the homepage

    @tes_1
    Scenario: Verify Homepage Title and Basic Elements
        When I wait for 2 seconds
        Then I should see the page title
        And I should see the main navigation menu
        And I should see the company logo
        When I wait for 6 seconds
        Then I should see the button with text "PRODUKTE"
        And I should see the button with text "SERVICE"
        And I should see the button with text "VERANSTALTUNGEN & MESSEN"
        And I should see the button with text "PROJEKTE"
        And I should see the button with text "NEWS"
        And I should see the button with text "ÜBER UNS"
        And I should see the button with text "JOB & KARRIERE"
        And I should see the button with text "DOWNLOADS"
        And I should see the footer information

    @tes_2
    Scenario: Verify and Validate Menu PRODUKTE
        When I wait for 2 seconds
        And I should see the button with text "PRODUKTE"
        When I click the products menu and navigate to all product
        Then I verify page "PRODUKTE" menu

    @tes_3
    Scenario: Verify and Validate Menu SERVICE
        When I wait for 2 seconds
        And I should see the button with text "SERVICE"
        When I click the button "SERVICE"
        Then I direct to page "SERVICE" menu

    @tes_4
    Scenario: Verify and Validate Menu VERANSTALTUNGEN & MESSEN
        When I wait for 2 seconds
        And I should see the button with text "VERANSTALTUNGEN & MESSEN"
        When I click the button "VERANSTALTUNGEN & MESSEN"
        Then I direct to page "VERANSTALTUNGEN & MESSEN" menu
        And I should see events and trade fairs content

    @tes_5
    Scenario: Verify and Validate Menu PROJEKTE
        When I wait for 2 seconds
        And I should see the button with text "PROJEKTE"
        When I click the button "PROJEKTE"
        Then I direct to page "PROJEKTE" menu
        And I should see projects content

    @tes_6
    Scenario: Verify and Validate Menu NEWS
        When I wait for 2 seconds
        And I should see the button with text "NEWS"
        When I click the button "NEWS"
        Then I direct to page "NEWS" menu
        And I should see news content

    @tes_7
    Scenario: Verify and Validate Menu ÜBER UNS
        When I wait for 2 seconds
        And I should see the button with text "ÜBER UNS"
        When I click the button "ÜBER UNS"
        Then I direct to page "ÜBER UNS" menu
        And I should see about us content

    @tes_8
    Scenario: Verify and Validate Menu JOBS & KARRIERE
        When I wait for 2 seconds
        And I should see the button with text "JOBS & KARRIERE"
        When I click the button "JOBS & KARRIERE"
        Then I direct to page "JOBS & KARRIERE" menu
        And I should see jobs and career content

    @tes_9
    Scenario: Verify and Validate Menu DOWNLOADS
        When I wait for 2 seconds
        And I should see the button with text "DOWNLOADS"
        When I click the button "DOWNLOADS"
        Then I direct to page "DOWNLOADS" menu
        And I should see downloads content





const { setHeadlessWhen } = require('@codeceptjs/configure');


// turn on headless mode when running with HEADLESS=true environment variable
// HEADLESS=true npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

exports.config = {
  // Path to the test files. This will now look for `.feature` files.
  tests: './features/*.feature',
  output: './output',
  helpers: {
    Playwright: {
      url: 'https://www.seba-hydrometrie.com',
      show: true,
      browser: 'chromium',
      waitForNavigation: 'domcontentloaded',
      timeout: 60000, // Increase from 30000 to 60000ms
    }
  },
  plugins: {
    screenshotOnFail: {
      enabled: true,
      dir: './output/',
      uniqueNames: true
    }
  },
  gherkin: {
    features: './features/*.feature',
    steps: './step_definitions/homepage_steps.js',
  },
  pauseOnFail: {},
  retryFailedStep: {
    enabled: true
  },
  tryTo: {
    enabled: true
  },

  include: {
    I: './steps_file.js'
  },
  name: 'seba-automation'
};
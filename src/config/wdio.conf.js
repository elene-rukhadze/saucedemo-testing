exports.config = {
  runner: "local",

  specs: ["../tests/**/*.tests.js"],

  maxInstances: 4,

  capabilities: [
    {
      browserName: "firefox",
    },
    {
      browserName: "MicrosoftEdge",
    },
  ],

  logLevel: "error",

  logLevels: {
    tests: "info",
  },

  baseUrl: "https://www.saucedemo.com",

  waitforTimeout: 10000,

  framework: "mocha",

  reporters: [
    "spec",
    [
      "allure",
      {
        outputDir: "allure-results",
      },
    ],
  ],

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
};

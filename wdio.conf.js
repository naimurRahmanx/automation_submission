exports.config = {
    runner: 'local',

    specs: [
        './test/specs/**/*.js'
    ],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        'wdio:chromedriverOptions': {
            logFileName: 'chromedriver.log',
            outputDir: 'logs',
        }
    }],

    logLevel: 'info',

    waitforTimeout: 20000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',

    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
}

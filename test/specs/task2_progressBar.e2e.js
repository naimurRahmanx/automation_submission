const { expect } = require("chai");
const DemoQAPage = require("../pageobjects/demoqa.page");
const ProgressBarPage = require("../pageobjects/progressBar.page");

describe("TASK 2 - Progress Bar", () => {

    it("should verify start -> reset -> refresh flow", async () => {

        await DemoQAPage.open();
        await DemoQAPage.clickWidgets();
        await ProgressBarPage.openProgressBar();

        await ProgressBarPage.progressContainer.waitForDisplayed();

        await ProgressBarPage.clickStartJS();

        await ProgressBarPage.resetButton.waitForDisplayed({ timeout: 20000 });

        expect(await ProgressBarPage.resetButton.isDisplayed()).to.be.true;

        await browser.refresh();

        let isVisibleAfterRefresh = false;
        try {
            isVisibleAfterRefresh = await ProgressBarPage.resetButton.isDisplayed();
        } catch {
            isVisibleAfterRefresh = false;
        }

        expect(isVisibleAfterRefresh).to.be.false;
    });
});

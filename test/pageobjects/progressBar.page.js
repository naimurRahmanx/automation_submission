class ProgressBarPage {

    get progressMenu() {
        return $("//span[text()='Progress Bar']");
    }

    get startButton() {
        return $("#startStopButton");
    }

    get resetButton() {
        return $("#resetButton");
    }

    get progressContainer() {
        return $("#progressBarContainer");
    }

    async openProgressBar() {
        await this.progressMenu.waitForDisplayed();
        await this.progressMenu.click();
    }

    async clickStartJS() {
        const btn = await this.startButton;
        await btn.waitForDisplayed();
        await browser.execute("arguments[0].click();", btn);
    }
}

module.exports = new ProgressBarPage();

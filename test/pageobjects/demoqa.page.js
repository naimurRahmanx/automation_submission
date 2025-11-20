class DemoQAPage {

    async open() {
        await browser.url("https://demoqa.com/");
    }

    get widgetsCard() {
        return $("//*[text()='Widgets']");
    }

    async clickWidgets() {
        await this.widgetsCard.scrollIntoView();
        await this.widgetsCard.click();
    }
}

module.exports = new DemoQAPage();

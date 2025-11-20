class NestedFramesPage {
    get frameTop() { return $('frame[name="frame-top"]'); }
    get frameMiddle() { return $('frame[name="frame-middle"]'); }
    get frameLeft() { return $('frame[name="frame-left"]'); }

    get content() { return $('#content'); }

    async open() {
        await browser.url('https://the-internet.herokuapp.com/nested_frames');
    }

    async getLeftText() {
        await browser.switchFrame(await this.frameTop);
        await browser.switchFrame(await this.frameLeft);
        return await $('body').getText();
    }

    async getMiddleText() {
        await browser.switchFrame(null);      // back to page
        await browser.switchFrame(await this.frameTop);
        await browser.switchFrame(await this.frameMiddle);
        return await this.content.getText();
    }
}

module.exports = new NestedFramesPage();

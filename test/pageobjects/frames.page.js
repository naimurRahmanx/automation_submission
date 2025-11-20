
class FramesPage {

    get framesLink() {
        return $("=Frames");
    }

    async openMainPage() {
        await browser.url("https://the-internet.herokuapp.com/");
    }

    async clickFrames() {
        await this.framesLink.click();
    }
}

module.exports = new FramesPage();



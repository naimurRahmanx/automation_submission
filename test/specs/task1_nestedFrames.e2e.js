


const nestedFramesPage = require('../pageobjects/nestedFrames.page');

describe('TASK 1 - Nested Frames', () => {
    it('should verify LEFT and MIDDLE text in frames', async () => {
        await nestedFramesPage.open();

        const leftText = await nestedFramesPage.getLeftText();
        const middleText = await nestedFramesPage.getMiddleText();

        console.log('LEFT:', leftText);
        console.log('MIDDLE:', middleText);

        expect(leftText).toContain('LEFT');
        expect(middleText).toContain('MIDDLE');
    });
});

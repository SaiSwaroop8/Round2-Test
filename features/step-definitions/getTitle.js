const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect, $ } = require('@wdio/globals')


// const pages = {
//     login: LoginPage
// }


Given('I open the web application', async () => {
    await browser.url('https://tpicap.com/tpicap/')
    //await pages[page].open()
});

When(`I capture the title of the web application`, async () => {
    const title = await browser.getTitle();
    console.log(`Captured title: ${title}`);
});

Then(`I print the title of the web application`, async () => {
     console.log(`Captured title: ${title}`);
     expect(title).toBe("Home | TP ICAP");
});

Then(`I close the web application`, async () => {
    await browser.closeWindow();
});
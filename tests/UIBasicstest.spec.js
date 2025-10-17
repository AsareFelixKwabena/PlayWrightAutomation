const {test,expect} = require('@playwright/test');
let {text} = require("node:stream/consumers");

//({browser}) --> playwright fixture  Fixtures are global variables
//async --> makes await activated
// npx playwright test --headed
test('Browser Context First Playwright',async ({browser})=>
{
    //chrome - plugins/cookies
   const context = await browser.newContext();
   const page= await context.newPage();
    const userName = page.locator('#username');
    const password = page.locator('#password');
    const signIn = page.locator('#signInBtn');
    const cardTitles =page.locator(".card-body a")
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   console.log(await page.title());
   //css => you have to  rely on only on css selector when using playwright   type, fill
    await page.locator('#username').fill("bdsghu");
    await page.locator('#password').fill("nhjh");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles =await cardTitles.allTextContents();

    console.log(allTitles);


});


//await page.goto("https://google.com/")
//get.title - assertion
//console.log(await page.title());
//await expect(page).toHaveTitle("Google");





test('UI Controls',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const userName = page.locator('#username');
    const password = page.locator('#password');
    const documentLink = page.locator("[href*='documents-request']");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Consultant");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();     //must use assertion in real-world projects
    console.log(await page.locator(".radiotextsty").last().isChecked());      // assertion for advance logics to get a boolean value True/False
    await page.locator("#terms").click();   //When actions(.click()) are performed outside, then AWAIT must be outside
    await expect(page.locator("#terms")).toBeChecked();     //assertion
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy(); //When actions(.isChecked) are performed inside AWAIT must be inside bracket of the page and locator
    await expect(documentLink).toHaveAttribute("class","blinkingText");

    //await page.pause();

});


test('Child Windows Handling ',async ({browser})=>  //async doesn't wait for steps pages to execute , it just  executes
{
    const context = await browser.newContext();
    const page= await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] =await  Promise.all([

    context.waitForEvent('page'), //listen for any nwe page (Promise --> pending, rejected, fulfilled)
    documentLink.click(), //new page is opened
    ])
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split("")[0]
    console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").textContent());




})
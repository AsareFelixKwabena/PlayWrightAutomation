const {test, expect,request} = require('@playwright/test');
const loginPayLoad = {"userEmail":"asarefelixkwabena@gmail.com","userPassword":"Felix@0543555718"}
let token;
test.beforeAll(async ()=>
{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/",
        {
            data:loginPayLoad
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token)



});



test.beforeEach(()=>
{


});



test('Place the order', async ({page}) => {

    page.addInitScript(value => {

        window.localStorage.setItem('token',value);
}, token );
    //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    //await page.locator("#userEmail").fill("asarefelixkwabena@gmail.com");
    //await page.locator("#userPassword").fill("Felix@0543555718");
    //await page.locator("#login").click();
    //await page.waitForLoadState('networkidle');
    const email = "";
    const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client/")
    const products = page.locator('.card-body');
    //await page.locator('.card-body').first().waitFor();
    const titles = await page.locator('.card-body').allTextContents();
    console.log(titles);
    const count = await products.count();
    await page
        .locator('.card-body')
        .filter({hasText: productName})
        .locator('text=Add To Cart')
        .click();

    //for (let i = 0; i < count; i++) {
    //    const productNameText = await products.nth(i).locator('b').textContent();
    //    if (productNameText.trim() === productName) {
    //        await products.nth(i).locator('text=Add To Cart').click();
    //        break;
    //    }
    //}
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count();
    for (let i = 0; i < optionsCount; ++i)
    {
        const text = await dropdown.locator('button').nth(i).textContent();
        if (text.trim() === "India")
        {
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*=myorders]").click()
    await page.locator("tbody").waitFor();
    const rows  = await page.locator("tbody tr");

    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =  await page.locator(".col-text ").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();


    //await page.pause();


});
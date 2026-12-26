import { test, expect } from "@playwright/test";

//getByTest() and getByAltText()
test("locator test case", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/hovers");
    await expect(page.getByText("Powered by")).toBeVisible();
});

//getByROle

test.only('login page ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name:'Login'}).click();
})
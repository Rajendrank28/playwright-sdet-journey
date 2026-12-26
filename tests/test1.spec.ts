import {test,expect} from "@playwright/test";

test("page contains 'welcome to the internet'",async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/');
    await expect(page.locator('body')).toContainText('Welcome to the-internet');
})
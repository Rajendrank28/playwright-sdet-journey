import {test,expect} from '@playwright/test';

test('x path locator', async({page})=>{
    await page.goto('https://www.learnwithdivyansha.com/demo.html')
    //relative x path by attribute
    await  expect(page.locator("//p[@class='subtitle']")).toContainText("A demo website for Selenium, Playwright and Automation Testing Practice");

    //relative x path by text
    await expect(page.locator("//h1[text()='Automation Practice Hub']")).toBeVisible();

    //relative path  contains
    await expect(page.locator('//button[contains(@onclick,"loginUser")]')).toBeVisible();
})
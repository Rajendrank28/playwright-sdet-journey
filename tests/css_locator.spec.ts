import {test,expect} from '@playwright/test';

test('css locators',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    // await expect(page.getByRole('button',{name:'Add Element'}).isVisible());
    await expect(page.getByRole('button', { name: 'Add Element' })).toBeVisible();
})


test('Css-selector ', async({page})=>{
   await page.goto('https://the-internet.herokuapp.com');
   //class selector
   await expect (page.locator('h1.heading')).toBeVisible();
   await expect(page.locator('h1.heading')).toHaveText('Welcome to the-internet');

   //#id selector
   await expect(page.locator('div#content')).toContainText('Welcome to the-internet');

   //nth selector for checkbox
   await expect(page.locator('input[type=checkbox]:nth-of-type(1)')).not.toBeChecked();
})


test('Nth selector ', async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/checkboxes');
   //nth selector for checkbox 

   await expect(page.locator('input[type=checkbox]:nth-of-type(1)')).not.toBeChecked();
   await expect(page.locator('input[type=checkbox]:nth-of-type(2)')).toBeChecked();
})

//attribute value
test.only('attribute value', async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/forgot_password');
   //nth selector for checkbox 
   await  (page.locator('button.radius[type=submit]')).click();
})


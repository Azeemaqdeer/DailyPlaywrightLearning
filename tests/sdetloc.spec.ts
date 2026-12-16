import { test, expect, Locator } from '@playwright/test';


test('LoginSauce',async({page})=>{

   await page.goto('https://www.saucedemo.com/'); 

await page.getByPlaceholder("Username").click();
await page.getByPlaceholder("Username").fill("standard_user");

await page.getByPlaceholder("Password").click();
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole('button', { name: 'Login' }).click();
await page.getByTitle('Products').isVisible(); 

})


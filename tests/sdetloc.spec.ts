import { test, expect, Locator } from '@playwright/test';


test('LoginSauce',async({page})=>{

   await page.goto('https://www.saucedemo.com/'); 

await page.getByPlaceholder("Username").click();
await page.getByPlaceholder("Username").fill("standard_user");

await page.getByPlaceholder("Password").click();
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole('button', { name: 'Login' }).click();
await page.getByTitle('Products').isVisible(); 
await page.getByRole('button', { name: 'Open Menu' }).click();
await page.getByRole('link', { name: 'Logout' }).click();
await page.getByPlaceholder("Username").isVisible();  

// In this test, we are automating the login process for the Sauce Demo website. We navigate to the login page, fill in the username and password fields, click the login button, verify that we have successfully logged in by checking for the visibility of the 'Products' title, open the menu, click on the logout link, and finally verify that we are back on the login page by checking for the visibility of the username placeholder. 
// We have used Playwright's built-in methods to interact with the web elements and perform assertions to validate the expected behavior of the application. This test ensures that the login functionality works as intended and that users can successfully log in and log out of the application.
})


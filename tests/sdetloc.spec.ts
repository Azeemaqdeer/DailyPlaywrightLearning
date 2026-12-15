import { test, expect, Locator } from '@playwright/test';

test('LoginSauce',async({page})=>{

   await page.goto('https://www.saucedemo.com/'); 

await page.getByPlaceholder("Username").click();
await page.getByPlaceholder("Username").fill("standard_user");

await page.getByPlaceholder("Password").click();
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole('button', { name: 'Login' }).click();


})

test("Playwright locator", async({page})=>{

   await page.goto('https://demo.nopcommerce.com/');

  const logo:Locator= await page.getByAltText("nopCommerce demo store");

  await  expect(logo).toBeVisible();
  await page.getByText("Welcome to our store").visible();

await page.getByRole('link', { name: 'Register' }).click();
await page.getByRole('heading', { name: 'Register' }).visible();
await page.getByLabel("First name:").fill("John");
await page.getByLabel("Last name:").fill("Doe");
await page.getByLabel("Email:").fill("johndoe@example.com");

})
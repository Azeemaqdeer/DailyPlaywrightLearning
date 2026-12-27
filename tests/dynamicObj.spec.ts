import {test, expect, Locator} from '@playwright/test'; 

test("dynamic object creation", async({page})=>{ 

await page.goto('https://testautomationpractice.blogspot.com/');

// Loop to click the button multiple times to create dynamic objects

for(let i=0; i<5; i++){ 

let btn:Locator = await page.locator('//button[text()="START" or text()="STOP"]');


await btn.click(); // Click the button to create a dynamic object
await page.waitForTimeout(2000); // Wait for 1 second to allow the dynamic object to be created

}
 
})
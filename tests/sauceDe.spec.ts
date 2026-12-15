import { test, expect } from '@playwright/test';
test('title',async({page})=>{

   await page.goto('https://sauce-demo.myshopify.com/'); 

    let title = await page.title();  
     console.log(title);
    
    await expect(page).toHaveURL('https://sauce-demo.myshopify.com/');



})


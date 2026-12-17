import { test, expect, Locator } from '@playwright/test';

test('Learning xpath creation',async({page})=>{


    await page.goto('https://demowebshop.tricentis.com/');
    //await expect(page).toHaveTitle(/Demo Web Shop/);
  const abclogo:Locator= page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");

    await expect(abclogo).toBeVisible();
})

test("relative xpath creation", async({page})=>{

await page.goto('https://demowebshop.tricentis.com/');
const relativelogo: Locator = await page.locator("//img[@alt='Tricentis Demo Web Shop']");

await expect(relativelogo).toBeVisible();

})

//Group of elements xpath creation
test("group of elements xpath creation", async({page})=>{

await page.goto('https://demowebshop.tricentis.com/');

const productscount:Locator = await page.locator("//h2/a[contains(@href, 'computer')]"); 

const count = await productscount.count();
 expect(count).toBeGreaterThan(0);
console.log(productscount.first().textContent)
})

test("find by position xpath creation", async({page})=>{


 await  page.goto('https://demowebshop.tricentis.com/');
  const listfirst:Locator = await page.locator("//div[@class='column follow-us']//li[position()=1]");
  //await expect(listfirst).toBeVisible();
  console.log(await listfirst.textContent());

})
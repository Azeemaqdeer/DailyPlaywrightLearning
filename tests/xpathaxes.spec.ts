import { test, expect, Locator } from '@playwright/test';


test("xpath axes", async ({page}) =>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp") 
//self node 
const germanycell:Locator = page.locator(" //td[text()='Germany']/self::td")
   await expect(germanycell).toHaveText("Germany"); 
   const parentrow:Locator = page.locator("//td[text()='Germany']/parent::tr");
   await expect(parentrow).toContainText("Alfreds Futterkiste Maria Anders Germany");

   console.log(await parentrow.textContent());

  const secondrow:Locator = await page.locator("//table[@id='customers']//tr[2]")

  console.log(await secondrow.textContent());
//ancestor node
const ancestortable:Locator = page.locator("//td[text()='Germany']/ancestor::table");
await expect(ancestortable).toHaveAttribute("id","customers");
//descendant node
const descendanttd:Locator = page.locator("//table[@id='customers']/descendant::td");
await expect(descendanttd).toHaveCount(18);


})
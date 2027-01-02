import {test, expect, Locator} from '@playwright/test'; 


//cascading style sheet locator
//html + js + css 
//Its faster then xpath locator 
//2. types of css locator 
//1 absolute css locator
//2 relative css locator
//tag with id  tag#id
//tag with class  tag.class
//tag with any other attribute  tag[attribute='value']
//tag with class and attribute tag.class[attribute='value']
test ("css locator", async({page})=>{



await page.goto('https://demowebshop.tricentis.com/'); 
await page.locator("input#small-searchterms").fill("computer");
await page.locator("input.search-box-text").clear();
await page.locator("input.search-box-text").fill("computer");
await page.locator("input[name='q']").clear();
await page.locator("input[name='q']").fill("computer");


})


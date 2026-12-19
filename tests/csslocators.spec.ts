import{test,expect,Locator} from "@playwright/test"

test("Verify CSS Locators", async ({page})=>{
  
     await page.goto("https://demowebshop.tricentis.com/");
 
       //1.tag#id   ---- "#" represents id

       //const searchbox:Locator= page.locator("input#small-searchterms");
       //await searchbox.fill("T-Shirts");

    await expect(page.locator("input#small-searchterms")).toBeVisible();
    //await page.locator("input#small-searchterms").fill("T-Shirts");
    await page.locator("#small-searchterms").fill("T-Shirts");

    await page.waitForTimeout(5000);

       //2.tag.class    ----- "." represents class
        
    //await page.locator("input.search-box-text").fill("T-Shirts");
    await page.locator(".search-box-text").fill("T-Shirts");

       //3. tag[attribute=value]
    //await page.locator("input[name=q]").fill("T-Shirts");
    await page.locator("[name=q]").fill("T-Shirts"); 
    
       //4.tag.class[attribute=value]
       //await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts");
    await page.locator(".search-box-text[value='Search store']").fill("T-Shirts");

})

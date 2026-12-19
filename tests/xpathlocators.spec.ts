import {test, expect, Locator} from "@playwright/test";

test("XPath demo in playwright", async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    //1. Absolute Xpath -logo
    const absolutelogo:Locator =page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");    
    await expect(absolutelogo).toBeVisible();
    
    //2. Relative Xpath --logo
    const relativelogo:Locator =page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativelogo).toBeVisible();

     //3. Contains()
     const products:Locator =page.locator("//h2/a[contains(@href,'computer')]");
     const productsCount: number= await products.count();
     expect(productsCount).toBeGreaterThan(0);
       
    //6. last()

    const lastitem:Locator =page.locator("//div[@class='column follow-us']//li[last()]");
    await expect(lastitem).toBeVisible();
    console.log("Text content of last element:", await lastitem.textContent());


    //7. position()

    const positionitem:Locator =page.locator("//div[@class='column follow-us']//li[position()=3]");
    await expect(positionitem).toBeVisible();
    console.log("Text Content of positional element: ", await positionitem.textContent());

})

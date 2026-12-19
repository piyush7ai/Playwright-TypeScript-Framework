import {test, expect, Locator} from '@playwright/test';
test("Comparing Methods",async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');

    const products:Locator=page.locator('.product-title');

    //1) innerText() vs textContent()
    //console.log(await products.nth(1).innerText()); // 14.1-inch Laptop
    //console.log(await products.nth(1).textContent());
  /*
    const count=await products.count();

    for(let i=0;i<count;i++)
    {
        //const productName:string=await products.nth(i).innerText();// Extracts plain text. Eliminates whitesapce and line
        //console.log(productName);

        //const productName:String | null =await products.nth(i).textContent(); // Extracts text including hidden elements.
        //console.log(productName);

        const productName: string | null = await products.nth(i).textContent();
        console.log(productName?.trim()); // trim eleminates all the hidden elements 
    }
*/
/*     
     //2) allInnerText() Vs allTextContent()

     console.log("****Comparing allInnerText() vs allTextContent()****")
     
     //const productNames: string[] =await products.allInnerTexts();
     //console.log("Products Names captured by allInnerText(): ", productNames);

     const productNames: string[] =await products.allTextContents();
     console.log("Products Names captured by allTextContent(): ", productNames);

     const productsNamesTrimmed : string[]=productNames.map(text=>text.trim());
     console.log("Product Names after trimmed: ", productsNamesTrimmed);
     */

    //3) all()--- converts locator---> Locator[]

    const productsLocators:Locator[]= await products.all();
    console.log(productsLocators);

   // console.log(await productsLocators[1].innerText());

   /* //for of loop
    for(let productloc of productsLocators)
    {
        console.log(await productloc.innerText());

    }
   */
    //for in loop
    for(let i in productsLocators)
    {
        console.log(await productsLocators[i].innerText());
    }


     
})
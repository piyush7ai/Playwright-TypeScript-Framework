import{test, expect, Locator} from "@playwright/test";

test("Verify dropdown is Sorted",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropDownoptions:Locator=page.locator('#animals>option');
    //console.log(await dropDownoptions.allTextContents());
    const optionsText:string[]=(await dropDownoptions.allTextContents()).map(text=>text.trim());
    
    const originalList:string[]=optionsText;
    const sortedList:string[]=optionsText.sort();

    console.log("original list:",originalList);
    console.log("Sorted list:",sortedList);
    
    expect(originalList).toEqual(sortedList);
    
})
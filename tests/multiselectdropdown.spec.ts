import{test, expect, Locator} from "@playwright/test";

test("Multi Select Drop down",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //1. select option from teh drop down( 4ways)
     //await page.locator("#colors").selectOption(['Red','Blue','Green']); //using visible text
     //await page.locator("#colors").selectOption(['red','green','white']);  //using value attribute
     //await page.locator("#colors").selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}]); //using label
     //await page.locator("#colors").selectOption([{index:0},{index:2},{index:4}]);  //using index
     

    //2. check no. of options in the dropdown(count)
   const dropdownOptions:Locator=page.locator('#colors>option');
   await expect(dropdownOptions).toHaveCount(7);


    
    //3. Check an option is present in the dropdown
    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
    console.log(optionsText)

    expect(optionsText).toContain('Green');  // check if array contains Green


   


    //4. printing options from dropdown
     for(const option of optionsText)
    {
        console.log(option)
    }

    await page.waitForTimeout(5000);


})
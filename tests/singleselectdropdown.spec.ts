import{test, expect, Locator} from "@playwright/test";

test("Single Select Drop down",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //1. select option from teh drop down( 4ways)

    //await page.locator('#country').selectOption('India');   //1. visible text
    //await page.locator('#country').selectOption({value:'uk'});  // by using value attribute
    //await page.locator('#country').selectOption({label:'India'});  // by using label
    //await page.locator('#country').selectOption({index:3});  // by using index

    //2. check no. of options in the dropdown(count)
    const dropdownOptions:Locator= page.locator('#country>option');
    await expect(dropdownOptions).toHaveCount(10);
    
    //3. Check an option is present in the dropdown
    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
    console.log(optionsText)

    expect(optionsText).toContain('Japan');  // check if array contains japan


    //4. printing options from dropdown
    for(const option of optionsText)
    {
        console.log(option)
    }
    
    
    await page.waitForTimeout(5000);


})
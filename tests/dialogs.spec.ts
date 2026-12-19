import{test, expect} from  "@playwright/test";


test("Simple Dialog",async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');


    page.on('dialog', (dialog)=>{
        dialog.accept();
    });

    await page.locator("#alertBtn").click();
    

    await page.waitForTimeout(5000);
    
})
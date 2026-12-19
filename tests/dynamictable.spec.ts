import {test, expect, Locator} from '@playwright/test';
test("Verify chrome CPU load in dynamic table", async({page})=>{

    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table:Locator = page.locator("table.table tbody");
    await expect (table).toBeVisible();

    //select all the rows, then find number of rows

    const rows:Locator[]=await table.locator("tr").all();
    console.log("Number of rows in table:",rows.length);
    expect(rows).toHaveLength(4);


    //Step 1 : For chrome process get value of CPU Load
    //Read each row check chrome presence
    
    let cpuLoad='';

    for(const row of rows)
    {
      const processName:string =await row.locator("td").nth(0).innerText();
      if(processName==="Chrome")
      {
         cpuLoad=await row.locator('td:has-Text("%")').innerText();
         //cpuLoad=await row.locator("td",{hasText:'%'}).innerText(); playwright syntax
         console.log("CPU load of chrome:",cpuLoad);
         break;

      }

    }

    //step 2 : Compare it with the value in yellow label
    let yellowboxtext: string=await page.locator("#chrome-cpu").innerText();
    console.log("Chrome CPU Load from yellow box:", yellowboxtext );

    if(yellowboxtext.includes(cpuLoad))
    {
        console.log("CPU load of chrome is equal")
    }
    else{
        console.log("CPU load of chrome is not equal");

    }

    expect(yellowboxtext).toContain(cpuLoad);

    await page.waitForTimeout(5000);

})
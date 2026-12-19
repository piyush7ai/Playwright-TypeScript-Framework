import{test, expect, Locator} from "@playwright/test";

test("static web table", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

   const table:Locator=page.locator("table[name='BookTable'] tbody");
   await expect(table).toBeVisible();

   //1) count no. of rows in a table

   const rows:Locator=table.locator("tr");  //returns all the rows including header //chaining of locators
   await expect(rows).toHaveCount(7);    // approach 1

   const rowCount:number=await rows.count();
   console.log("Number of rows in a table:",rowCount);
   expect(rowCount).toBe(7);    //approach 2


   //2) count number of headers/colums
   const columns:Locator=rows.locator("th");  //returns all the columns including header //chaining of locators
   await expect(columns).toHaveCount(4);    // approach 1

   const columnCount:number=await columns.count();
   console.log("Number of columns/headers in a table:",columnCount);
   expect(columnCount).toBe(4);    //approach 2

   //3) Read all data from 2nd row (index 2 means 3rd row including header)
   const secondRowCells:Locator=rows.nth(2).locator('td');

   const secondRowTexts : string[]=await secondRowCells.allInnerTexts();
   console.log("2nd Row data:", secondRowTexts);

   await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']); //assertion

   console.log("printing 2nd row data.....");

   for(let text of secondRowTexts)
   {
    console.log(text);
   }


//4) Read all data from the table(excluding header)

console.log('Printing all Table Data.....');

const allRowData= await rows.all(); // get all row locators //all() return array of locators

console.log("BookName Author Subject Price");

for(let row of allRowData.slice(1))    // slice(1)--> skip header row
{
    const cols=await row.locator('td').allInnerTexts();
    console.log(cols.join('\t'));    // join('\t') converts array format into normal format
}




})
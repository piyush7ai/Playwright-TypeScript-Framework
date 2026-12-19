import {test, expect, Locator} from "@playwright/test"

test ("XPath Axes demo", async ({page})=>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //1. self axis - select <td> elements that contains "Germany"

    const germanyCell: Locator=page.locator("//td[text()='Germany']/self::td");
    await expect(germanyCell).toHaveText('Germany');

    //2. Parent axis - Get parent <tr> of thr "Germany"cell

    const parentRow:Locator = page.locator("//td[text()='Germany']/parent::tr");

    await expect(parentRow).toContainText("Maria Anders");
    
    //3. child axis - Get all <td> children of the second <tr> in the table

    const secondRowCells: Locator= page.locator("//table[@id='customers']//tr[2]/child::td"); //returns multiple element td's
    await expect(secondRowCells).toHaveCount(3);

    //4. ancestor axis - Get ancestor <table> of the "Germany" cell

    const table:Locator= page.locator("//td[text()='Germany']/ancestor::table");
    await expect(table).toHaveAttribute('id','customers');
 
    //5. descendant axis - Get all <td> elements under the table
    const allTds:Locator= page.locator("//table[@id='customers']/descendant::td");
    await expect(allTds).toHaveCount(18);

    //6. following axis - Get the <td> that comes after "Germany" in document order

    const followingCell: Locator =page.locator("//td[normalize-space()='Germany']/following::td[1]");
    await expect(followingCell).toHaveText("Centro comercial Moctezuma");

    //7. following-sibling axis - Get <td>s to the right of he "Germany"
    const rightSublings: Locator =page.locator("//td[normalize-space()='Germany']/following-sibling::td");
    await expect(rightSublings).toHaveCount(0);

    //8. preceding axis - get the <td> just before "Germany"

    const precedingCell:Locator=page.locator("//td[normalize-space()='Germany']/preceding::td[1]");
    await expect(precedingCell).toHaveText("Maria Anders");

    //9. preceding-sibling axis - Get <td> to the left of "Germany"

    const leftSiblings:Locator=page.locator("//td[normalize-space()='Germany']/preceding-sibling::td");
    await expect(leftSiblings).toHaveCount(2);

    await expect(leftSiblings.nth(0)).toHaveText("Alfreds Futterkiste");
    await expect(leftSiblings.nth(1)).toHaveText("Maria Anders");
    
})
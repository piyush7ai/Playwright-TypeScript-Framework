import{test,Locator, expect} from '@playwright/test';
test('Booking.com Date Picker Test - Check-in and Check-out', async({page})=>{
 await page.goto('http://www.booking.com/');

 //Click on the date picker field to open calender
 await page.getByTestId('searchbox-dates-container').click();

 //===Check-in Date selection ====
 let checkinYear: string ="2026";
 let checkinMonth: string = "October";
 let checkinDay: string = "20";

// Navigate through the calendar to find the desored check-in month and year
while(true)
{
  const checkInMonthYear = await page.locator('h3:has-text("August 2026")').nth(0).innerText();
  const currentMonth = checkInMonthYear.split("")[0];      //October 2026
  const currentYear = checkInMonthYear.split(" ")[1];
 
  if(currentMonth === checkinMonth && currentYear===checkinYear)
  {
    break;
  }
  else
  {
    await page.getByRole('button', { name: 'Next month' }).click();
  }
}

//Select the specific check-in-date
let allDates = await page.locator('table.b8cb066a tbody').nth(0).locator('td').all();
let checkinDateSelected = false;

for(let date of allDates){
    const dateText = await date.innerText();
    if(dateText === checkinDay){
        await date.click();
        checkinDateSelected = true;
        break;
    }
}

// Assertion to confirm check-in date was selected
expect(checkinDateSelected).toBeTruthy();

//=== Check-out Date Selection ===
 let checkoutYear: string ="2026";
 let checkoutMonth: string = "July";
 let checkoutDay: string = "20";

 // Navigate through the calendar to find the desored check-in month and year
while(true)
{
  const checkOutMonthYear = await page.locator("h3[aria-live='polite']").nth(1).innerText();
  const currentMonth = checkOutMonthYear.split("")[0];      //February 2026
  const currentYear = checkOutMonthYear.split(" ")[1];
 
  if(currentMonth === checkoutMonth && currentYear===checkoutYear)
  {
    break;
  }
  else
  {
    await page.locator('button[aria-label="Next month"]').click();
  }
}

//Select the specific check-in-date
allDates = await page.locator('table.b8cb066a tbody').nth(1).locator('td').all();
let checkoutDateSelected = false;

for(let date of allDates){
    const dateText = await date.innerText();
    if(dateText === checkinDay){
        await date.click();
        checkoutDateSelected = true;
        break;
    }
}

// Assertion to confirm check-in date was selected
 expect(checkoutDateSelected).toBeTruthy();
  
 await page.waitForTimeout(5000); //just to visually observe the result during test run (optional)
})   
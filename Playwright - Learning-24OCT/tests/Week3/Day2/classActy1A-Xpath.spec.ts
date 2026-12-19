/*Classroom Activity 1:
---------------------
Write the typescript code to login to leaftaps application using Advanced Xpaths.

https://leaftaps.com/opentaps/control/main
Sample credentials :
Username:democsr2
Password: crmsfa
*/

///Classroom Assignment – Playwright with Advanced XPath

//Application: https://leaftaps.com/opentaps/control/main

//Topic: Advanced XPath Locators with Playwright + TypeScript

/*Objective
Automate the Leaftaps application using Advanced XPath locators and perform the following end-to-end scenario.
Assignment – Step-by-Step Tasks
Step 1: Launch the Application
Navigate to the Leaftaps application.
Identify the Username and Password fields using Advanced XPath.
Enter valid login credentials.
Click the Login button.
Step 2: Navigate to CRM/SFA
Identify the CRM/SFA link using an Advanced XPath locator.
Click the CRM/SFA link.
Verify that the application navigates to the CRM/SFA home page.
Step 3: Verify Home Page Title
Retrieve the page title using Playwright.
Print the page title in the console.
Validate the page title using an appropriate Playwright assertion.
Step 4: Navigate to Leads
Identify the Leads button/link using Advanced XPath.
Click the Leads button/link.
Verify that the application navigates to the Leads page.*/

import test from '@playwright/test';

test('Advance Xpath', async({page})=>{

     await page.goto('https://leaftaps.com/opentaps/control/main')

     await page.locator('//input[@id="password"]/preceding::input[@id="username"]').fill('democsr2')
     
     await page.locator('//input[@id="username"]/following::input[@id="password"]').fill('crmsfa')

     await page.locator('//input[@type="submit"]').click()

     await page.locator('//a[contains(normalize-space(),"CRM/SFA")]').click()

     let pagetitle = await page.title()
     console.log(pagetitle);

     await page.locator('//a[text()="Leads"]').click()
     

})
/*Classroom Activity 1:
----------------------

Write a Playwright script to perform the following actions on the Salesforce login page:
1. Navigate to the Salesforce login page.
2. Use different CSS selector strategies (ID, Class, Attribute) to locate the username and password fields.
3. Enter sample credentials into the username and password fields.
4. Click the login button using a CSS selector.
5. Verify that the login was successful by checking for a specific element on the landing page.
https://login.salesforce.com/?locale=in
Sample credentials :
Username:yuvarani.sekar@testleaf.com
Password: TestLeaf@2028*/

import test from "@playwright/test"

test('Login Salesforce account',async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
     await page.locator('#username').fill('yuvarani.sekar@testleaf.com')
     await page.locator('[type="submit"]').click()
     await page.waitForLoadState('domcontentloaded')
     await page.locator('[id ="password"]').fill('TestLeaf@2028')
     await page.locator('[type="submit"]').click()
     
     let title = await page.title()
     console.log(title)
})
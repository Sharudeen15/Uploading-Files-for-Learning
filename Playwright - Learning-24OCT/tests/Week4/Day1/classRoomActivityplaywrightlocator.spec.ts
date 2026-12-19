/*Class Room activity
URL : https://leaftaps.com/opentaps/control/main
Username: .fill('democsr2')
Password: crmsfa
click on login button
click on crm/sfa
in home page click on leads button
in leads page click on create leads*/

import { test } from "@playwright/test";

test('Learn playwright locators',async({page})=>{
await page.goto('https://leaftaps.com/opentaps/control/main')
await page.getByLabel("username").fill("democsr2")
await page.getByLabel("password").fill("crmsfa")
await page. getByRole('button', {name:'Login'}).click()
await page.getByText('CRM/SFA').click()
await page.getByText('Leads',{exact:true}).click()
await page.getByText('Create Lead',{exact:true}).click()
})
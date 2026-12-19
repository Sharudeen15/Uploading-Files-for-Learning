import test from "@playwright/test";

test('Classs room activity for select dropdown', async({page})=>{
await page.goto('https://leaftaps.com/opentaps/control/main')

//login to the testleaf
await page.locator('[name="USERNAME"]').fill('democsr2')
await page.locator('#password').fill('crmsfa')
await page.locator('.decorativeSubmit').click()
await page.locator('text=CRM/SFA').click()
await page.waitForTimeout(1000)
await page.locator('a[href="/crmsfa/control/leadsMain"]').click()

//await page.locator('input').fill('democsr')

await page.waitForTimeout(3000)
await page.waitForTimeout(3000)
await page.locator('a[href="/crmsfa/control/createLeadForm"]').click()

//using index
await page.locator('select[name="industryEnumId"]').click()
let ddCount = page.locator('select[name="industryEnumId"]>option')
let dcount = await ddCount.count()
console.log(dcount)

//iterating using for loop
for(let index=0; index<dcount; index++) {
console.log(await ddCount.nth(index).innerText());

}

})
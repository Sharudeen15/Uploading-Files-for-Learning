import { chromium, firefox, test } from "@playwright/test";

test('learn to launch the browser', async()=>{
let browser = await chromium.launch()
let context = await browser.newContext()
let page = await context.newPage()

await page.goto('https://www.samsung.com/us/')
await page.waitForTimeout(3000)
 })
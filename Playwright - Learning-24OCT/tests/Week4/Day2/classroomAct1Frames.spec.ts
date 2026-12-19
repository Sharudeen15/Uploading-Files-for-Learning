/*Launch the browser
Navigate to the URL- https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm
Switch to the iFrame containing the "Try it" button
Ensure the webpage elements are fully loaded (Playwright auto-waits)
Click the "Try It" button inside the frame
Handle the Confirm Alert by clicking either "OK" or "Cancel"
Verify that the appropriate message is displayed on the webpage "You pressed OK!"*/

import { test, expect } from '@playwright/test';

test('Confirm Alert using Frames', async ({ page }) => {
  await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm');
  const frame = page.frameLocator('#iframeResult');
  page.on('dialog', dialog => dialog.accept());
  await frame.locator('button').click();

});
//import {test, expect} from '@playwrite/Test';
import { test, expect, request } from '@playwright/test';


test('go to contact us page and fill the format', async ({ page }) => {

//await page.waitForEvent('browser');
    await page.goto('https://automationexercise.com/');

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.getByRole('link', { name: 'Contact us' }).click();

    await page.locator("//input [@type ='text']").first().fill('Sanjay varma');


   await page.waitForTimeout(5000);
    await page.locator("//input[@name='email']").last().fill('sanjay@gmail.com');

    await page.getByPlaceholder('Subject').fill('hey my faviourite subjevct is automation');

await page.getByPlaceholder('Your Message Here').type ('hey i am sanjay varma and i am learning automation');

await page.locator('.btn.btn-primary.pull-left.submit_form').click();
  console.log('Hence it is clicking the button');
});
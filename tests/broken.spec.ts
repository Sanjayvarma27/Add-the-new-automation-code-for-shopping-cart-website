import {test,expect, request} from '@playwright/test';

test('check the broken link',async ({page})=>{

await page.goto('https://www.hyrtutorials.com/');

await page.getByRole('link', {name : 'Selenium Practice'}).click();


await page.close();
});
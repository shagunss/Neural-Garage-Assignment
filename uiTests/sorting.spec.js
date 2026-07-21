import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';

test.only('Sort Low To High',async({page})=>{

await page.goto('https://www.saucedemo.com');

const login=new LoginPage(page);
const inventory=new InventoryPage(page);

await login.login('standard_user','secret_sauce');

await inventory.sortLowToHigh();

await inventory.verifySorting();

});
import {test} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage';

test('Checkout Flow',async({page})=>{

await page.goto('https://www.saucedemo.com');

const login=new LoginPage(page);
const inventory=new InventoryPage(page);
const cart=new CartPage(page);
const checkout=new CheckoutPage(page);

await login.login('standard_user','secret_sauce');

await inventory.addProduct('Sauce Labs Backpack');

await inventory.openCart();

await cart.checkout();

await checkout.enterInfo(
'Shagun',
'Sharma',
'110001'
);

await checkout.verifySummary();

await checkout.finish();

await checkout.verifyOrderPlaced();

});
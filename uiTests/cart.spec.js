import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';

test('Cart Flow',async({page})=>{

await page.goto('https://www.saucedemo.com');

const login=new LoginPage(page);
const inventory=new InventoryPage(page);
const cart=new CartPage(page);

await login.login('standard_user','secret_sauce');

await inventory.addProduct('Sauce Labs Backpack');
await inventory.addProduct('Sauce Labs Bike Light');
await inventory.addProduct('Sauce Labs Bolt T-Shirt');

await inventory.verifyCartCount(3);

await inventory.openCart();

await cart.verifyProduct('Sauce Labs Backpack');
await cart.verifyProduct('Sauce Labs Bike Light');
await cart.verifyPrice('$29.99');

await cart.removeProduct('Sauce Labs Bike Light');

await cart.verifyRemoved('Sauce Labs Bike Light');

});

test('Verify empty cart after removing all products', async ({ page }) => {

    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await page.goto('https://www.saucedemo.com');

    await login.login('standard_user', 'secret_sauce');

    await inventory.addProduct('Sauce Labs Backpack');
    await inventory.addProduct('Sauce Labs Bike Light');

    await inventory.openCart();

    await cart.removeProduct('Sauce Labs Backpack');
    await cart.removeProduct('Sauce Labs Bike Light');

    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

});
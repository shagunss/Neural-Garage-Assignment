import { expect } from '@playwright/test';

export class CartPage{

constructor(page){

this.page=page;

}

async verifyProduct(product){

await expect(this.page.locator('.inventory_item_name',{hasText:product})).toBeVisible();

}

async verifyPrice(price){

await expect(this.page.locator(`text=${price}`)).toBeVisible();

}

async removeProduct(product){

await this.page.locator('.cart_item')
.filter({hasText:product})
.getByRole('button')
.click();

}

async verifyRemoved(product){

await expect(this.page.locator(`text=${product}`)).toHaveCount(0);

}

async checkout(){

await this.page.click('#checkout');

}

}
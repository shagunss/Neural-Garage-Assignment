import { expect } from '@playwright/test';

export class InventoryPage{

constructor(page){

this.page=page;

this.cartBadge='.shopping_cart_badge';
this.cart='.shopping_cart_link';

}

async addProduct(product){

await this.page.locator('.inventory_item')
.filter({hasText:product})
.getByRole('button')
.click();

}

async verifyCartCount(count){

await expect(this.page.locator(this.cartBadge)).toHaveText(count.toString());

}

async openCart(){

await this.page.click(this.cart);

}

async sortLowToHigh(){

await this.page.selectOption('.product_sort_container','lohi');

}

async verifySorting(){

const prices=await this.page.locator('.inventory_item_price').allTextContents();

const nums=prices.map(p=>Number(p.replace('$','')));

const sorted=[...nums].sort((a,b)=>a-b);

expect(nums).toEqual(sorted);

}

}
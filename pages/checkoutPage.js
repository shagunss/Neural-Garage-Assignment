import { expect } from '@playwright/test';

export class CheckoutPage{

constructor(page){

this.page=page;

}

async enterInfo(first,last,zip){

await this.page.fill('#first-name',first);
await this.page.fill('#last-name',last);
await this.page.fill('#postal-code',zip);

await this.page.click('#continue');

}

async verifySummary(){

await expect(this.page.locator('.summary_subtotal_label')).toBeVisible();
await expect(this.page.locator('.summary_tax_label')).toBeVisible();
await expect(this.page.locator('.summary_total_label')).toBeVisible();

}

async finish(){

await this.page.click('#finish');

}

async verifyOrderPlaced(){

await expect(this.page.locator('.complete-header'))
.toHaveText('Thank you for your order!');

}

}
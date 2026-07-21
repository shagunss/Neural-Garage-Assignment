import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page){

        this.page=page;

        this.username='#user-name';
        this.password='#password';
        this.loginBtn='#login-button';
        this.error='h3[data-test="error"]';

    }

    async login(user,pass){

        await this.page.fill(this.username,user);
        await this.page.fill(this.password,pass);
        await this.page.click(this.loginBtn);

    }

    async verifyInventory(){

        await expect(this.page).toHaveURL(/inventory/);

    }

    async verifyError(message){

        await expect(this.page.locator(this.error)).toHaveText(message);

    }

}
import {test} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {users} from '../testData/users';

test.beforeEach(async({page})=>{

await page.goto('https://www.saucedemo.com');

});

test('Valid Login',async({page})=>{

const login=new LoginPage(page);

await login.login(users.standard.username,users.standard.password);

await login.verifyInventory();

});

test('Invalid Login',async({page})=>{

const login=new LoginPage(page);

await login.login(users.invalid.username,users.invalid.password);

await login.verifyError(
'Epic sadface: Username and password do not match any user in this service'
);

});

test('Locked User',async({page})=>{

const login=new LoginPage(page);

await login.login(users.locked.username,users.locked.password);

await login.verifyError(
'Epic sadface: Sorry, this user has been locked out.'
);

});
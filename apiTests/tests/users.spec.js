import { test, expect } from '@playwright/test';
import { ApiHelper } from './utils/apiHelper';

let api;

test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
});

test('Get All Users', async () => {

    const response = await api.get('/users');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.length).toBeGreaterThan(0);

});

test('Get User', async () => {

    const response = await api.get('/users/1');

    const body = await response.json();

    expect(body.id).toBe(1);

});

test('Create User', async () => {

    const payload = {

        email: "abc@test.com",
        username: "playwright",
        password: "123456"

    };

    const response = await api.post('/users', payload);

    expect(response.status()).toBe(200);

});

test('Update User', async () => {

    const payload = {

        email: "updated@test.com"

    };

    const response = await api.put('/users/2', payload);

    expect(response.status()).toBe(200);

});

test('Delete User', async () => {

    const response = await api.delete('/users/2');

    expect(response.status()).toBe(200);

});
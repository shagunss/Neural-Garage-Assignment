import { test, expect } from '@playwright/test';
import { ApiHelper } from './utils/apiHelper';

let api;

test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
});

test('Login', async () => {

    const payload = {

        username: "mor_2314",
        password: "83r5^_"

    };

    const response = await api.post('/auth/login', payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('token');

});
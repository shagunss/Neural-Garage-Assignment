import { test, expect } from '@playwright/test';
import { ApiHelper } from './utils/apiHelper';

let api;

test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
});

test('Get All Carts', async () => {

    const response = await api.get('/carts');

    expect(response.status()).toBe(200);

});

test('Get Cart', async () => {

    const response = await api.get('/carts/1');

    const body = await response.json();

    expect(body.id).toBe(1);

});

test('Get User Cart', async () => {

    const response = await api.get('/carts/user/2');

    expect(response.status()).toBe(200);

});

test('Create Cart', async () => {

    const payload = {

        userId: 2,

        date: "2026-07-21",

        products: [
            {
                productId: 1,
                quantity: 2
            }
        ]

    };

    const response = await api.post('/carts', payload);

    expect(response.status()).toBe(200);

});

test('Update Cart', async () => {

    const payload = {

        userId: 2,

        date: "2026-07-21",

        products: [
            {
                productId: 5,
                quantity: 4
            }
        ]

    };

    const response = await api.put('/carts/1', payload);

    expect(response.status()).toBe(200);

});

test('Delete Cart', async () => {

    const response = await api.delete('/carts/1');

    expect(response.status()).toBe(200);

});
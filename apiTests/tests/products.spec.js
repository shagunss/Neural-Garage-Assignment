import { test, expect } from '@playwright/test';
import { ApiHelper } from './utils/apiHelper';

let api;

test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
});

test('Get All Products', async () => {

    const response = await api.get('/products');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('title');
    expect(body[0]).toHaveProperty('price');
    expect(body[0]).toHaveProperty('category');
});

test('Get Product By Id', async () => {

    const response = await api.get('/products/1');

    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.id).toBe(1);
});

test('Get Limited Products', async () => {

    const response = await api.get('/products?limit=5');

    const body = await response.json();

    expect(body.length).toBe(5);
});

test('Sort Products Desc', async () => {

    const response = await api.get('/products?sort=desc');

    expect(response.status()).toBe(200);

});

test('Get Categories', async () => {

    const response = await api.get('/products/categories');

    const body = await response.json();

    expect(body.length).toBeGreaterThan(0);

});

test('Get Products By Category', async () => {

    const response = await api.get("/products/category/electronics");

    const body = await response.json();

    expect(body[0].category).toBe("electronics");

});

test('Create Product', async () => {

    const payload = {

        title: "Playwright Product",
        price: 100,
        description: "Automation Testing",
        image: "https://i.pravatar.cc",
        category: "electronics"

    };

    const response = await api.post('/products', payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe(payload.title);

});

test('Update Product', async () => {

    const payload = {

        title: "Updated Product",
        price: 300

    };

    const response = await api.put('/products/7', payload);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.title).toBe(payload.title);

});

test('Delete Product', async () => {

    const response = await api.delete('/products/7');

    expect(response.status()).toBe(200);

});
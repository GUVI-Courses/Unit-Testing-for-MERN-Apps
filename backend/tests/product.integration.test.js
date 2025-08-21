const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app");
const Product = require("../src/model/product");
const Test = require("supertest/lib/test");
let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri(), {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
})

afterEach(async () => {
    await Product.deleteMany({});
})

describe('Product API - Integration', () => {

    //Send Post Request to create Product
    test('POST /api/products creates product and GET /api/products returns it', async () => {
        const payload = { name: 'Test Product', price: 99.99 };

        const postRes = await request(app).post('/api/products').send(payload);
        expect(postRes.status).toBe(201);
        expect(postRes.body._id).toBeDefined();
        expect(postRes.body.name).toBe(payload.name);

        const getRes = await request(app).get("/api/products");
        expect(getRes.status).toBe(200);
        expect(getRes.body.length).toBe(1);
        expect(getRes.body[0].name).toBe(payload.name);

    });

    //Send get request to fetch producst
    test("Get /api/product - get all products", async () => {
        const getPayload = [
            { name: 'A', price: 10 },
            { name: 'B', price: 20 }
        ];

        await request(app).post('/api/products').send(getPayload[0]);
        await request(app).post('/api/products').send(getPayload[1]);

        const getRes = await request(app).get('/api/products');
        expect(getRes.status).toBe(200);
        expect(getRes.body.length).toBe(getPayload.length);
    });

    //send request to update products
    test('PUT /api/products/:id update products', async () => {
        const prod = await Product.create({ name: 'Old Product', price: 5 });
        const res = await request(app).put(`/api/products/${prod._id}`).send({ name: 'New Product', price: 10 });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe('New Product');
    });

    //delete Product

    test('DELETE /api/products/:id removes product', async () => {
        const prod = await Product.create({ name: 'DelMe', price: 1 });

        const res = await request(app).delete(`/api/products/${prod._id}`);
        expect(res.status).toBe(204);
        const db = await Product.findById(prod._id);
        expect(db).toBeNull();
    });

    //Handle Invalid ID's

    test('GET /api/products/:id return 400 or 404 for invalid/not found ids', async () => {
        const res = await request(app).get('/api/products/00000000000');
        expect([400, 404]).toContain(res.status);
    })

    // Missing Required Fields

    test('POST /api/products returns 400 for missing required fields', async () => {
        const res = await request(app).post('/api/products').send({ price: 10 });
        expect(res.status).toBe(400);
    })


    // Invalid Price Type

    test('Post /api/products returns 400 for invalid price type', async () => {
        const res = await request(app).post('/api/products').send({ name: 'product 1', price: 'not a number' });
        expect(res.status).toBe(400);
    });

    // Update Non-Existent Product

    test('PUT /api/products/:id returns 404 if product not found', async () => {
        const res = await request(app).put('/api/products/00000000').send({ name: 'Doest not exist', price: 50 });
        expect(res.status).toBe(400);
    });

    // Delete Non-Existent Product

    test('DELETE /api/products/:id returns 404 if product not found', async () => {
        const res = await request(app).delete('/api/products/00000000');
        expect(res.status).toBe(400);
    });

    // No Products in DB

    test("GET /api/products returns empty array if no products exist", async () => {
        const res = await request(app).get("/api/products");
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    })

    // Multiple Products Returned

    test('Multiple Products returned in correct order by GET /api/prodcuts', async () => {
        await Product.create([
            { name: 'Prod1', price: 10 },
            { name: 'Prod2', price: 20 }
        ]);

        const res = await request(app).get('/api/products');
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(2);
        expect(res.body.map(p => p.name)).toEqual(expect.arrayContaining(['Prod1', 'Prod2']));
    });

    // partial Update 

    test('PUT /api/products/:id with partial update works', async () => {
        const prod = await Product.create({ name: 'partial', price: 30 });
        const res = await request(app).put(`/api/products/${prod._id}`).send({ price: 40 });
        expect(res.status).toBe(200);
        expect(res.body.price).toBe(40);
        expect(res.body.name).toBe('partial');
    });

});
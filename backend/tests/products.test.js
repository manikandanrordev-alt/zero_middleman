const request = require('supertest');
const createApp = require('../app');
const { setupTestDB, clearTestDB, teardownTestDB } = require('./setup');

const app = createApp();

beforeAll(async () => {
  await setupTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await teardownTestDB();
});

async function createSellerAndShop() {
  const reg = await request(app).post('/api/auth/register').send({
    name: 'Seller One',
    email: 'sellerp@example.com',
    password: 'Password123!',
    role: 'seller',
    isAdultDeclared: true,
    dpdpConsent: true,
  });

  const shop = await request(app)
    .post('/api/shops')
    .set('Authorization', `Bearer ${reg.body.token}`)
    .send({
      name: 'Sri Lakshmi Organics',
      category: 'Vegetables & Fruits',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      description: 'Organic farm produce.',
    });

  return { token: reg.body.token, shopId: shop.body.data.id };
}

describe('Products API (/api/products)', () => {
  it('creates, lists, filters, sorts, updates, and soft-deletes a product without leaking floorPricePaise', async () => {
    const { token, shopId } = await createSellerAndShop();

    const createRes = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        shopId,
        name: 'Native Country Tomatoes',
        category: 'vegetables',
        unit: 'kg',
        basePricePaise: 4000,
        floorPricePaise: 3000,
        minOrderQty: 2,
        stock: 80,
        description: 'Fresh morning harvest tomatoes.',
      });

    expect(createRes.status).toBe(201);
    const productId = createRes.body.data.id;
    expect(createRes.body.data.floorPricePaise).toBeUndefined();
    expect(createRes.body.data.basePricePaise).toBe(4000);

    const listRes = await request(app).get('/api/products?category=vegetables&sortBy=basePricePaise&sortOrder=asc');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.length).toBe(1);
    expect(listRes.body.data[0].floorPricePaise).toBeUndefined();

    const updateRes = await request(app)
      .put(`/api/products/${productId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ stock: 100 });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.stock).toBe(100);

    const delRes = await request(app)
      .delete(`/api/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(delRes.status).toBe(204);

    const afterDel = await request(app).get(`/api/products/${productId}`);
    expect(afterDel.status).toBe(404);
  });

  it('rejects invalid category enum and pagination limit > 50', async () => {
    const badCat = await request(app).get('/api/products?category=electronics');
    expect(badCat.status).toBe(400);

    const badLimit = await request(app).get('/api/products?limit=200');
    expect(badLimit.status).toBe(400);
  });
});

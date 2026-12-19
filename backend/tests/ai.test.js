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

describe('RAG AI Pricing Advisory API (/api/ai/suggest-price)', () => {
  it('returns grounded buyer advisory without leaking seller floorPricePaise', async () => {
    const sellerReg = await request(app).post('/api/auth/register').send({
      name: 'Seller AI',
      email: 'sellerai@example.com',
      password: 'Password123!',
      role: 'seller',
      isAdultDeclared: true,
      dpdpConsent: true,
    });
    const buyerReg = await request(app).post('/api/auth/register').send({
      name: 'Buyer AI',
      email: 'buyerai@example.com',
      password: 'Password123!',
      role: 'buyer',
      isAdultDeclared: true,
      dpdpConsent: true,
    });

    const shop = await request(app)
      .post('/api/shops')
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({
        name: 'AI Test Shop',
        category: 'Vegetables & Fruits',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        description: 'Fresh produce.',
      });

    const product = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({
        shopId: shop.body.data.id,
        name: 'Native Tomatoes',
        category: 'vegetables',
        unit: 'kg',
        basePricePaise: 4000,
        floorPricePaise: 3600,
        minOrderQty: 2,
        stock: 100,
        description: 'Fresh tomatoes.',
      });

    // Buyer request
    const buyerRes = await request(app)
      .post('/api/ai/suggest-price')
      .set('Authorization', `Bearer ${buyerReg.body.token}`)
      .send({ productId: product.body.data.id, quantity: 10 });

    expect(buyerRes.status).toBe(200);
    expect(buyerRes.body.data.role).toBe('buyer');
    expect(buyerRes.body.data.floorPricePaise).toBeUndefined();
    expect(buyerRes.body.data.rangeMinPaise).toBeGreaterThanOrEqual(2000);
    expect(buyerRes.body.data.rangeMaxPaise).toBeLessThanOrEqual(4000);
    expect(buyerRes.body.data.disclaimer).toContain('non-binding');

    // Seller request respects private floor (3600)
    const sellerRes = await request(app)
      .post('/api/ai/suggest-price')
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({ productId: product.body.data.id, quantity: 10 });

    expect(sellerRes.status).toBe(200);
    expect(sellerRes.body.data.rangeMinPaise).toBeGreaterThanOrEqual(3600);
  });
});

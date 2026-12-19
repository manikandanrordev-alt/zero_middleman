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

describe('Seller Dashboard API (/api/dashboard/stats)', () => {
  it('returns seller-scoped non-revenue KPIs', async () => {
    const sellerReg = await request(app).post('/api/auth/register').send({
      name: 'Seller Dash',
      email: 'sellerd@example.com',
      password: 'Password123!',
      role: 'seller',
      isAdultDeclared: true,
      dpdpConsent: true,
    });
    const buyerReg = await request(app).post('/api/auth/register').send({
      name: 'Buyer Dash',
      email: 'buyerd@example.com',
      password: 'Password123!',
      role: 'buyer',
      isAdultDeclared: true,
      dpdpConsent: true,
    });

    const shop = await request(app)
      .post('/api/shops')
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({
        name: 'Dash Store',
        category: 'Vegetables & Fruits',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        description: 'Dashboard test store.',
      });

    const product = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({
        shopId: shop.body.data.id,
        name: 'Onions',
        category: 'vegetables',
        unit: 'kg',
        basePricePaise: 5000,
        minOrderQty: 1,
        stock: 20,
        description: 'Red onions.',
      });

    const sess = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${buyerReg.body.token}`)
      .send({ productId: product.body.data.id });

    const off = await request(app)
      .post(`/api/sessions/${sess.body.data.id}/offers`)
      .set('Authorization', `Bearer ${buyerReg.body.token}`)
      .send({ unitPricePaise: 4500, quantity: 4 });

    await request(app)
      .patch(`/api/offers/${off.body.data.id}/respond`)
      .set('Authorization', `Bearer ${sellerReg.body.token}`)
      .send({ action: 'accept' });

    const statsRes = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${sellerReg.body.token}`);

    expect(statsRes.status).toBe(200);
    expect(statsRes.body.data.totalInquiries).toBe(1);
    expect(statsRes.body.data.acceptanceRate).toBe(100);
    expect(statsRes.body.data.productsListed).toBe(1);
    expect(statsRes.body.data.settledVolumePaise).toBe(18000);
    expect(statsRes.body.data.label).toBe('Settled Volume (Non-Revenue)');
  });
});

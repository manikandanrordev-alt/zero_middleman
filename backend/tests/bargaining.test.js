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

async function setupMarketplace() {
  const sellerReg = await request(app).post('/api/auth/register').send({
    name: 'Seller',
    email: 'sellerb@example.com',
    password: 'Password123!',
    role: 'seller',
    isAdultDeclared: true,
    dpdpConsent: true,
  });
  const buyerReg = await request(app).post('/api/auth/register').send({
    name: 'Buyer',
    email: 'buyerb@example.com',
    password: 'Password123!',
    role: 'buyer',
    isAdultDeclared: true,
    dpdpConsent: true,
  });

  const shop = await request(app)
    .post('/api/shops')
    .set('Authorization', `Bearer ${sellerReg.body.token}`)
    .send({
      name: 'Farm Store',
      category: 'Vegetables & Fruits',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      description: 'Fresh farm produce.',
    });

  const product = await request(app)
    .post('/api/products')
    .set('Authorization', `Bearer ${sellerReg.body.token}`)
    .send({
      shopId: shop.body.data.id,
      name: 'Tomatoes',
      category: 'vegetables',
      unit: 'kg',
      basePricePaise: 4000,
      minOrderQty: 2,
      stock: 50,
      description: 'Native country tomatoes.',
    });

  return {
    sellerToken: sellerReg.body.token,
    buyerToken: buyerReg.body.token,
    productId: product.body.data.id,
  };
}

describe('Bargaining Sessions, Messages & Offers API', () => {
  it('supports full negotiation workflow: start session, mask contacts, lowball guard, counter, accept', async () => {
    const { sellerToken, buyerToken, productId } = await setupMarketplace();

    // 1. Start session as buyer
    const sessRes = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ productId });
    expect(sessRes.status).toBe(201);
    const sessionId = sessRes.body.data.id;

    // 2. Send message with phone number -> DPDP masked
    const msgRes = await request(app)
      .post(`/api/sessions/${sessionId}/messages`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ content: 'Call me at 9876543210 for delivery' });
    expect(msgRes.status).toBe(201);
    expect(msgRes.body.data.content).toContain('[CONTACT MASKED BY ZERO POLICY]');
    expect(msgRes.body.data.content).not.toContain('9876543210');

    // 3. Lowball offer (< 50% of 4000 = 2000) rejected
    const lowballRes = await request(app)
      .post(`/api/sessions/${sessionId}/offers`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ unitPricePaise: 1500, quantity: 10 });
    expect(lowballRes.status).toBe(400);

    // 4. Valid offer from buyer
    const offerRes = await request(app)
      .post(`/api/sessions/${sessionId}/offers`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ unitPricePaise: 3200, quantity: 10 });
    expect(offerRes.status).toBe(201);
    const offerId = offerRes.body.data.id;

    // 5. Buyer cannot accept their own offer
    const selfAccept = await request(app)
      .patch(`/api/offers/${offerId}/respond`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ action: 'accept' });
    expect(selfAccept.status).toBe(403);

    // 6. Seller counters
    const counterRes = await request(app)
      .patch(`/api/offers/${offerId}/respond`)
      .set('Authorization', `Bearer ${sellerToken}`)
      .send({ action: 'counter', unitPricePaise: 3500, quantity: 10 });
    expect(counterRes.status).toBe(200);
    const counterOfferId = counterRes.body.data.offer.id;

    // 7. Buyer accepts counter-offer
    const acceptRes = await request(app)
      .patch(`/api/offers/${counterOfferId}/respond`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ action: 'accept' });
    expect(acceptRes.status).toBe(200);
    expect(acceptRes.body.data.offer.status).toBe('accepted');
    expect(acceptRes.body.data.session.status).toBe('agreed');
  });

  it('allows proposer to withdraw a pending offer', async () => {
    const { buyerToken, productId } = await setupMarketplace();

    const sessRes = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ productId });

    const offerRes = await request(app)
      .post(`/api/sessions/${sessRes.body.data.id}/offers`)
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ unitPricePaise: 3000, quantity: 5 });

    const withdrawRes = await request(app)
      .patch(`/api/offers/${offerRes.body.data.id}/withdraw`)
      .set('Authorization', `Bearer ${buyerToken}`);

    expect(withdrawRes.status).toBe(200);
    expect(withdrawRes.body.data.status).toBe('withdrawn');
  });
});

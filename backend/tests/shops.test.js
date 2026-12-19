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

async function registerSeller(email = 'seller@example.com') {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Lakshmi',
    email,
    password: 'Password123!',
    role: 'seller',
    shopName: 'Sri Lakshmi Organics',
    isAdultDeclared: true,
    dpdpConsent: true,
  });
  return res.body;
}

describe('Shops API (/api/shops)', () => {
  it('creates, lists, searches, paginates, and updates a shop', async () => {
    const { token } = await registerSeller();

    const createRes = await request(app)
      .post('/api/shops')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Sri Lakshmi Organics',
        category: 'Vegetables & Fruits',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        distanceKm: 2.4,
        description: 'Farm-fresh native produce grown with zero chemical pesticides.',
      });

    expect(createRes.status).toBe(201);
    const shopId = createRes.body.data.id;
    expect(shopId).toBeDefined();
    expect(createRes.body.data._id).toBeUndefined();

    const listRes = await request(app).get('/api/shops?q=Lakshmi&page=1&limit=5');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.length).toBe(1);
    expect(listRes.body.total).toBe(1);

    const getRes = await request(app).get(`/api/shops/${shopId}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.name).toBe('Sri Lakshmi Organics');

    const updateRes = await request(app)
      .put(`/api/shops/${shopId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ ward: 'Ward 12' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.ward).toBe('Ward 12');
  });

  it('prevents another seller from updating a shop they do not own', async () => {
    const seller1 = await registerSeller('s1@example.com');
    const seller2 = await registerSeller('s2@example.com');

    const created = await request(app)
      .post('/api/shops')
      .set('Authorization', `Bearer ${seller1.token}`)
      .send({
        name: 'Shop One',
        category: 'Groceries & Spices',
        district: 'Salem',
        state: 'Tamil Nadu',
        description: 'Authentic spices.',
      });

    const res = await request(app)
      .put(`/api/shops/${created.body.data.id}`)
      .set('Authorization', `Bearer ${seller2.token}`)
      .send({ name: 'Hijacked' });

    expect(res.status).toBe(403);
  });

  it('returns 400 for invalid ObjectId and 404 for nonexistent shop', async () => {
    const badId = await request(app).get('/api/shops/invalid-id');
    expect(badId.status).toBe(400);

    const notFound = await request(app).get('/api/shops/507f1f77bcf86cd799439011');
    expect(notFound.status).toBe(404);
  });
});

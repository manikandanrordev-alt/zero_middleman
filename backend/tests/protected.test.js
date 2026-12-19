const request = require('supertest');
const jwt = require('jsonwebtoken');
const createApp = require('../app');
const User = require('../models/User');
const { JWT_SECRET } = require('../config/env');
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

describe('Protected Routes & Authorization Middleware', () => {
  it('allows access to /api/auth/me with valid token', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Buyer One',
      email: 'buyer1@example.com',
      password: 'Password123!',
      role: 'buyer',
      isAdultDeclared: true,
      dpdpConsent: true,
    });

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${reg.body.token}`);

    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('buyer1@example.com');
  });

  it('returns 401 for missing, malformed, invalid-signature, and expired tokens', async () => {
    const missing = await request(app).get('/api/auth/me');
    expect(missing.status).toBe(401);

    const malformed = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer not.a.jwt');
    expect(malformed.status).toBe(401);

    const badSig = jwt.sign({ sub: '507f1f77bcf86cd799439011' }, 'wrong-secret');
    const invalidSig = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${badSig}`);
    expect(invalidSig.status).toBe(401);

    const expired = jwt.sign({ sub: '507f1f77bcf86cd799439011' }, JWT_SECRET, { expiresIn: -10 });
    const expiredRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${expired}`);
    expect(expiredRes.status).toBe(401);
  });

  it('returns 401 when authenticated user no longer exists', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Temp User',
      email: 'temp@example.com',
      password: 'Password123!',
      isAdultDeclared: true,
      dpdpConsent: true,
    });

    await User.deleteOne({ email: 'temp@example.com' });

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${reg.body.token}`);

    expect(res.status).toBe(401);
  });

  it('returns 403 when buyer attempts seller-only endpoint', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Buyer Only',
      email: 'buyeronly@example.com',
      password: 'Password123!',
      role: 'buyer',
      isAdultDeclared: true,
      dpdpConsent: true,
    });

    const res = await request(app)
      .post('/api/shops')
      .set('Authorization', `Bearer ${reg.body.token}`)
      .send({
        name: 'Unauthorized Shop',
        category: 'Vegetables & Fruits',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        description: 'Should be blocked by role middleware.',
      });

    expect(res.status).toBe(403);
  });
});

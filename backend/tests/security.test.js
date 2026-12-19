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

describe('Security, Rate Limiting & Error Handling', () => {
  it('returns 200 on /api/health without authentication', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.database).toBe('connected');
  });

  it('returns 404 JSON envelope for unknown routes', async () => {
    const res = await request(app).get('/api/nonexistent-endpoint');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('Route not found');
  });

  it('sanitizes NoSQL $-operators from request payloads', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: { $gt: '' },
      password: 'Password123!',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects invalid sortBy fields on list endpoints', async () => {
    const res = await request(app).get('/api/products?sortBy=$where');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('enforces auth rate limiting when enabled', async () => {
    const limitedApp = createApp({
      rateLimitOptions: { forceInTest: true, max: 2, windowMs: 60000 },
    });

    await request(limitedApp).post('/api/auth/login').send({ email: 'a@b.com', password: '123' });
    await request(limitedApp).post('/api/auth/login').send({ email: 'a@b.com', password: '123' });
    const third = await request(limitedApp).post('/api/auth/login').send({ email: 'a@b.com', password: '123' });

    expect(third.status).toBe(429);
    expect(third.body.success).toBe(false);
  });
});

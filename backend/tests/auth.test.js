const request = require('supertest');
const createApp = require('../app');
const User = require('../models/User');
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

describe('Authentication API (/api/auth)', () => {
  const validBuyer = {
    name: 'Selvam R.',
    email: 'selvam@example.com',
    password: 'StrongPassword123!',
    role: 'buyer',
    isAdultDeclared: true,
    dpdpConsent: true,
  };

  it('registers a buyer, hashes password, and omits passwordHash in response', async () => {
    const res = await request(app).post('/api/auth/register').send(validBuyer);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe('selvam@example.com');
    expect(res.body.user.role).toBe('buyer');
    expect(res.body.user.passwordHash).toBeUndefined();
    expect(res.body.user._id).toBeUndefined();
    expect(res.body.user.id).toBeDefined();

    const dbUser = await User.findOne({ email: 'selvam@example.com' }).select('+passwordHash');
    expect(dbUser.passwordHash).not.toBe(validBuyer.password);
    expect(dbUser.passwordHash.startsWith('$2')).toBe(true);
  });

  it('prevents privilege escalation when role=admin is sent during registration', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...validBuyer, role: 'admin' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects duplicate email registration with 409', async () => {
    await request(app).post('/api/auth/register').send(validBuyer);
    const res = await request(app).post('/api/auth/register').send(validBuyer);

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('rejects weak password, invalid email, and missing 18+ declaration', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test',
      email: 'not-an-email',
      password: '123',
      isAdultDeclared: false,
      dpdpConsent: true,
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  it('logs in with valid credentials and returns JWT', async () => {
    await request(app).post('/api/auth/register').send(validBuyer);
    const res = await request(app).post('/api/auth/login').send({
      email: validBuyer.email,
      password: validBuyer.password,
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.passwordHash).toBeUndefined();
  });

  it('returns identical generic 401 message for unknown email and wrong password', async () => {
    await request(app).post('/api/auth/register').send(validBuyer);

    const wrongPass = await request(app).post('/api/auth/login').send({
      email: validBuyer.email,
      password: 'WrongPassword123',
    });
    const unknownEmail = await request(app).post('/api/auth/login').send({
      email: 'nobody@example.com',
      password: validBuyer.password,
    });

    expect(wrongPass.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPass.body.message).toBe(unknownEmail.body.message);
  });
});

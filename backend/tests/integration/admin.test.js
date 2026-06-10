import request from 'supertest';
import { app } from '../../src/app.js';
import Admin from '../../src/models/Admin.js';

describe('Admin API', () => {
  beforeAll(async () => {
    await Admin.create({ username: 'testadmin', password: 'testpass123' });
  });

  afterAll(async () => {
    await Admin.deleteMany({});
  });

  it('should login with valid credentials', async () => {
    const res = await request(app).post('/api/admin/login').send({ username: 'testadmin', password: 'testpass123' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('should reject invalid credentials', async () => {
    const res = await request(app).post('/api/admin/login').send({ username: 'testadmin', password: 'wrong' });
    expect(res.status).toBe(401);
  });
});

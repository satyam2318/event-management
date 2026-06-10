import request from 'supertest';
import { app } from '../../src/app.js';
import Event from '../../src/models/Event.js';

describe('Event API', () => {
  let testEvent;

  beforeAll(async () => {
    testEvent = await Event.create({ name: 'Test Event', date: new Date(), venue: 'Test Venue' });
  });

  afterAll(async () => {
    await Event.deleteMany({});
  });

  it('should get event by id', async () => {
    const res = await request(app).get(`/api/events/${testEvent._id}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Test Event');
  });

  it('should return 404 for non-existent event', async () => {
    const res = await request(app).get('/api/events/64b8f9a7e4b0c8f1a2d3e4f5');
    expect(res.status).toBe(404);
  });
});

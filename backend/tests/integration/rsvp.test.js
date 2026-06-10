import request from 'supertest';
import { app } from '../../src/app.js';
import Event from '../../src/models/Event.js';
import RSVP from '../../src/models/RSVP.js';

describe('RSVP API', () => {
  let testEvent;

  beforeAll(async () => {
    testEvent = await Event.create({
      name: 'Test Event',
      date: new Date(Date.now() + 86400000),
      venue: 'Test Venue'
    });
  });

  afterAll(async () => {
    await Event.deleteMany({});
    await RSVP.deleteMany({});
  });

  it('should submit a valid RSVP', async () => {
    const res = await request(app)
      .post(`/api/events/${testEvent._id}/rsvp`)
      .send({ name: 'Test User', email: 'test@example.com', plusOne: true });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('should reject duplicate RSVP', async () => {
    await request(app)
      .post(`/api/events/${testEvent._id}/rsvp`)
      .send({ name: 'Test User', email: 'test@example.com', plusOne: true });
    const res = await request(app)
      .post(`/api/events/${testEvent._id}/rsvp`)
      .send({ name: 'Test User', email: 'test@example.com', plusOne: true });
    expect(res.status).toBe(409);
  });
});

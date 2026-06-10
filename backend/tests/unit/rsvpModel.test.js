import RSVP from '../../src/models/RSVP.js';

describe('RSVP Model', () => {
  it('should create a valid RSVP', () => {
    const rsvp = new RSVP({ eventId: 'event1', name: 'John', email: 'john@test.com', plusOne: true });
    expect(rsvp.name).toBe('John');
    expect(rsvp.plusOne).toBe(true);
  });

  it('should require name', () => {
    const rsvp = new RSVP({ eventId: 'event1', email: 'john@test.com' });
    const err = rsvp.validateSync();
    expect(err.errors.name).toBeDefined();
  });

  it('should validate email format', () => {
    const rsvp = new RSVP({ eventId: 'event1', name: 'John', email: 'invalid' });
    const err = rsvp.validateSync();
    expect(err.errors.email).toBeDefined();
  });
});

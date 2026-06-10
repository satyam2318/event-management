import mongoose from 'mongoose';
import Event from '../models/Event.js';
import RSVP from '../models/RSVP.js';
import { broadcastGuestCount } from '../services/socketService.js';

export const submitRSVP = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, plusOne } = req.body;

    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ success: false, message: 'RSVP is closed for this event' });
    }

    const existingRSVP = await RSVP.findOne({ eventId: id, email });
    if (existingRSVP) {
      return res.status(409).json({ success: false, message: 'You have already RSVPed for this event', error: 'DUPLICATE_RSVP' });
    }

    const rsvp = await RSVP.create({ eventId: id, name, email, plusOne: plusOne || false });

    const guestCount = await RSVP.countDocuments({ eventId: id });
    const totalCount = await RSVP.aggregate([
      { $match: { eventId: new mongoose.Types.ObjectId(id) } },
      { $group: { _id: null, total: { $sum: { $cond: ['$plusOne', 2, 1] } } } }
    ]);

    broadcastGuestCount(id, { guests: guestCount, total: totalCount[0]?.total || guestCount });

    res.status(201).json({ success: true, message: 'RSVP submitted successfully', data: rsvp });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'You have already RSVPed for this event', error: 'DUPLICATE_RSVP' });
    }
    res.status(500).json({ success: false, message: 'Failed to submit RSVP', error: error.message });
  }
};

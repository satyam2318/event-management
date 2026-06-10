import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import RSVP from '../models/RSVP.js';

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username }).select('+password');
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '24h' });
    res.json({ token, username: admin.username });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getGuestList = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 50, search = '' } = req.query;
    const skip = (page - 1) * limit;

    const query = { eventId: id };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const [guests, total] = await Promise.all([
      RSVP.find(query).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      RSVP.countDocuments(query)
    ]);

    res.json({
      totalGuests: total,
      totalWithPlusOnes: guests.filter(g => g.plusOne).length + total,
      guests: guests.map(g => g.toObject()),
      pagination: { page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const exportCSV = async (req, res) => {
  try {
    const { id } = req.params;
    const guests = await RSVP.find({ eventId: id }).sort({ createdAt: -1 });

    const headers = ['Name', 'Email', 'Plus One', 'Submitted At'];
    const rows = guests.map(g => [g.name, g.email, g.plusOne ? 'Yes' : 'No', g.createdAt.toISOString()]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=guest-list.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

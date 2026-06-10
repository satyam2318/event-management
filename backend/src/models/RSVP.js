import mongoose from 'mongoose';

const rsvpSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: [true, 'Event ID is required']
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  plusOne: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

rsvpSchema.index({ eventId: 1, email: 1 }, { unique: true });
rsvpSchema.index({ eventId: 1, createdAt: -1 });

const RSVP = mongoose.model('RSVP', rsvpSchema);

export default RSVP;

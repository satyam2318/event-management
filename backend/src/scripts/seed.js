import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Admin from '../models/Admin.js';
import Event from '../models/Event.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '..', '.env') });

const seed = async () => {
  try {
    console.log('MONGODB_URI:', process.env.MONGODB_URI);
    console.log('ADMIN_USERNAME:', process.env.ADMIN_USERNAME);
    console.log('ADMIN_PASSWORD:', process.env.ADMIN_PASSWORD);
    
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env file');
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Admin.deleteMany({});
    await Event.deleteMany({});

    const admin = await Admin.create({ username: process.env.ADMIN_USERNAME, password: process.env.ADMIN_PASSWORD });
    console.log('Admin created:', admin.username);

    const event = await Event.create({ name: 'Summer Gala 2024', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), venue: 'Grand Hotel Ballroom', description: 'Annual summer celebration' });
    console.log('Event created:', event.name);

    await mongoose.disconnect();
    console.log('Seeding complete');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();

# Event Management App - Implementation Plan

## 1. Project Overview

The Event Management App is a full-stack web application that enables event organizers to manage RSVPs with a professional interface and real-time insights. The application consists of four core modules:

1. **Event Details Page** - Displays event information (name, date, venue)
2. **RSVP Form** - Allows guests to submit attendance with name, email, and +1 option
3. **Live Guest Count Badge** - Real-time display of confirmed attendees
4. **Admin Dashboard** - Secure interface for managing the guest list

---

## 2. Technology Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Frontend** | React.js | 18.x | Component-based UI |
| **Backend** | Node.js + Express | 18.x / 4.x | REST API |
| **Database** | MongoDB | 6.x | Document storage |
| **Real-time** | Socket.io | 4.x | WebSocket communication |
| **Authentication** | JWT | - | Secure admin access |
| **Styling** | Tailwind CSS | 3.x | Responsive design |
| **Testing** | Jest + React Testing Library | - | Unit/Integration tests |
| **E2E Testing** | Cypress | - | End-to-end tests |
| **Containerization** | Docker | - | Deployment |
| **Web Server** | Nginx | - | Reverse proxy |

---

## 3. Project Structure

```
event-management/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── socket.js
│   │   ├── models/
│   │   │   ├── Event.js
│   │   │   └── RSVP.js
│   │   ├── routes/
│   │   │   ├── eventRoutes.js
│   │   │   ├── rsvpRoutes.js
│   │   │   └── adminRoutes.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── validation.js
│   │   ├── controllers/
│   │   │   ├── eventController.js
│   │   │   ├── rsvpController.js
│   │   │   └── adminController.js
│   │   ├── services/
│   │   │   └── socketService.js
│   │   └── app.js
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── setup.js
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventDetails/
│   │   │   ├── RSVPForm/
│   │   │   ├── GuestCountBadge/
│   │   │   └── AdminDashboard/
│   │   ├── pages/
│   │   │   ├── EventPage.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── hooks/
│   │   │   └── useWebSocket.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── utils/
│   │   │   └── validation.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 4. Database Schema

### 4.1 Event Collection

```javascript
{
  _id: ObjectId,
  name: String,           // "Summer Gala 2024"
  date: Date,             // ISO8601 datetime
  venue: String,          // "Grand Hotel Ballroom"
  description: String,    // Event description
  capacity: Number,       // Optional max capacity
  createdAt: Date,
  updatedAt: Date
}
```

### 4.2 RSVP Collection

```javascript
{
  _id: ObjectId,
  eventId: ObjectId,      // Reference to Event
  name: String,           // Guest full name
  email: String,          // Guest email (unique per event)
  plusOne: Boolean,       // Bringing a guest
  submittedAt: Date,      // ISO8601 datetime
  createdAt: Date,
  updatedAt: Date
}
```

### 4.3 Indexes

```javascript
// RSVP Collection
db.rsvps.createIndex({ eventId: 1, email: 1 }, { unique: true })
db.rsvps.createIndex({ eventId: 1, submittedAt: -1 })
db.rsvps.createIndex({ eventId: 1 })
```

---

## 5. API Design

### 5.1 Public Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/events/:id` | Get event details | No |
| GET | `/api/events/:id/guest-count` | Get live guest count | No |
| POST | `/api/events/:id/rsvp` | Submit RSVP | No |

### 5.2 Admin Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/admin/login` | Admin authentication | No |
| GET | `/api/admin/events/:id/guests` | Get guest list | Yes |
| GET | `/api/admin/events/:id/stats` | Get event statistics | Yes |
| GET | `/api/admin/events/:id/export` | Export guest list CSV | Yes |

### 5.3 Request/Response Examples

#### GET `/api/events/:id`
```json
{
  "id": "string",
  "name": "Summer Gala 2024",
  "date": "2024-06-15T18:00:00Z",
  "venue": "Grand Hotel Ballroom",
  "description": "Annual summer celebration"
}
```

#### POST `/api/events/:id/rsvp`
```json
// Request
{
  "name": "John Doe",
  "email": "john@example.com",
  "plusOne": true
}

// Response (Success)
{
  "success": true,
  "message": "RSVP submitted successfully",
  "data": {
    "id": "rsvp_id",
    "name": "John Doe",
    "email": "john@example.com",
    "plusOne": true,
    "submittedAt": "2024-06-10T10:00:00Z"
  }
}

// Response (Error)
{
  "success": false,
  "message": "Email already RSVPed for this event",
  "error": "DUPLICATE_RSVP"
}
```

#### GET `/api/admin/events/:id/guests`
```json
{
  "totalGuests": 150,
  "totalWithPlusOnes": 180,
  "guests": [
    {
      "id": "rsvp_id",
      "name": "John Doe",
      "email": "john@example.com",
      "plusOne": true,
      "submittedAt": "2024-06-10T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "totalPages": 3
  }
}
```

---

## 6. Backend Implementation

### 6.1 Setup Steps

1. Initialize Node.js project with Express
2. Configure MongoDB connection with Mongoose
3. Set up environment variables (.env)
4. Configure CORS for frontend
5. Set up Socket.io server

### 6.2 Key Files

#### `backend/src/config/database.js`
```javascript
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
```

#### `backend/src/models/RSVP.js`
```javascript
import mongoose from 'mongoose';

const rsvpSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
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

// Compound unique index for event + email
rsvpSchema.index({ eventId: 1, email: 1 }, { unique: true });

const RSVP = mongoose.model('RSVP', rsvpSchema);

export default RSVP;
```

### 6.3 Socket.io Implementation

```javascript
// backend/src/services/socketService.js
import { Server } from 'socket.io';

let io;

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Join event room for real-time updates
    socket.on('join-event', (eventId) => {
      socket.join(`event-${eventId}`);
      console.log(`Socket ${socket.id} joined event-${eventId}`);
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const broadcastGuestCount = (eventId, count) => {
  if (io) {
    io.to(`event-${eventId}`).emit('guest-count-update', { eventId, count });
  }
};

export const getIO = () => io;
```

### 6.4 RSVP Controller with Duplicate Prevention

```javascript
// backend/src/controllers/rsvpController.js
import RSVP from '../models/RSVP.js';
import Event from '../models/Event.js';
import { broadcastGuestCount } from '../services/socketService.js';

export const submitRSVP = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { name, email, plusOne } = req.body;

    // Validate event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if event date has passed
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'RSVP is closed for this event'
      });
    }

    // Check for duplicate RSVP
    const existingRSVP = await RSVP.findOne({ eventId, email });
    if (existingRSVP) {
      return res.status(409).json({
        success: false,
        message: 'You have already RSVPed for this event',
        error: 'DUPLICATE_RSVP'
      });
    }

    // Create new RSVP
    const rsvp = await RSVP.create({
      eventId,
      name,
      email,
      plusOne: plusOne || false
    });

    // Get updated count
    const guestCount = await RSVP.countDocuments({ eventId });
    const totalCount = await RSVP.aggregate([
      { $match: { eventId: mongoose.Types.ObjectId(eventId) } },
      { $group: { _id: null, total: { $sum: { $cond: ["$plusOne", 2, 1] } } } }
    ]);

    // Broadcast update
    broadcastGuestCount(eventId, {
      guests: guestCount,
      total: totalCount[0]?.total || guestCount
    });

    return res.status(201).json({
      success: true,
      message: 'RSVP submitted successfully',
      data: rsvp
    });

  } catch (error) {
    console.error('RSVP submission error:', error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'You have already RSVPed for this event',
        error: 'DUPLICATE_RSVP'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to submit RSVP',
      error: error.message
    });
  }
};
```

---

## 7. Frontend Implementation

### 7.1 Setup Steps

1. Initialize React project with Vite
2. Install dependencies (React Router, Axios, Socket.io Client, Tailwind CSS)
3. Configure Tailwind CSS
4. Set up project structure

### 7.2 Key Components

#### Event Details Page (`frontend/src/components/EventDetails/EventDetails.jsx`)
```jsx
import { useState, useEffect } from 'react';
import { fetchEventDetails } from '../../services/api';

const EventDetails = ({ eventId }) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const data = await fetchEventDetails(eventId);
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [eventId]);

  if (loading) return <div className="animate-pulse">Loading...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">{event.name}</h1>
      <div className="space-y-2 text-lg">
        <p className="flex items-center gap-2">
          <span>📅</span>
          {new Date(event.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
        <p className="flex items-center gap-2">
          <span>📍</span>
          {event.venue}
        </p>
      </div>
      {event.description && (
        <p className="mt-6 text-gray-600">{event.description}</p>
      )}
    </div>
  );
};

export default EventDetails;
```

#### RSVP Form (`frontend/src/components/RSVPForm/RSVPForm.jsx`)
```jsx
import { useState } from 'react';
import { submitRSVP } from '../../services/api';

const RSVPForm = ({ eventId, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    plusOne: false
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSubmitting(true);
    try {
      const response = await submitRSVP(eventId, formData);
      onSuccess?.(response);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">RSVP</h2>
      
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={`w-full px-3 py-2 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div className="mb-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.plusOne}
            onChange={(e) => setFormData({ ...formData, plusOne: e.target.checked })}
            className="w-4 h-4"
          />
          <span>I'm bringing a +1</span>
        </label>
      </div>

      {errors.submit && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errors.submit}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {submitting ? 'Submitting...' : 'Submit RSVP'}
      </button>
    </form>
  );
};

export default RSVPForm;
```

#### Live Guest Count Badge (`frontend/src/components/GuestCountBadge/GuestCountBadge.jsx`)
```jsx
import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { fetchGuestCount } from '../../services/api';

const GuestCountBadge = ({ eventId }) => {
  const [count, setCount] = useState({ guests: 0, total: 0 });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Initial fetch
    const loadCount = async () => {
      try {
        const data = await fetchGuestCount(eventId);
        setCount(data);
      } catch (error) {
        console.error('Failed to fetch guest count:', error);
      }
    };
    loadCount();

    // WebSocket connection
    const socket = io(process.env.REACT_APP_API_URL);
    
    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join-event', eventId);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('guest-count-update', (data) => {
      if (data.eventId === eventId) {
        setCount({ guests: data.count.guests, total: data.count.total });
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [eventId]);

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full">
      <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
      <span className="font-semibold">{count.total}</span>
      <span>attending</span>
    </div>
  );
};

export default GuestCountBadge;
```

#### Admin Dashboard (`frontend/src/pages/AdminDashboard.jsx`)
```jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin, fetchGuestList, exportCSV } from '../services/api';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [guests, setGuests] = useState([]);
  const [stats, setStats] = useState({ totalGuests: 0, totalWithPlusOnes: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('submittedAt');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
      loadGuests();
    }
  }, []);

  const loadGuests = async () => {
    try {
      const data = await fetchGuestList();
      setGuests(data.guests);
      setStats({ totalGuests: data.totalGuests, totalWithPlusOnes: data.totalWithPlusOnes });
    } catch (error) {
      console.error('Failed to load guests:', error);
    }
  };

  const handleLogin = async (credentials) => {
    try {
      const { token } = await adminLogin(credentials);
      localStorage.setItem('adminToken', token);
      setIsAuthenticated(true);
      loadGuests();
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  const handleExport = async () => {
    try {
      const csv = await exportCSV();
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'guest-list.csv';
      a.click();
    } catch (error) {
      alert('Failed to export guest list');
    }
  };

  const filteredGuests = guests
    .filter(guest => 
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'submittedAt') return new Date(b.submittedAt) - new Date(a.submittedAt);
      return 0;
    });

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => { localStorage.removeItem('adminToken'); navigate('/'); }}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm">Total Guests</h3>
            <p className="text-3xl font-bold">{stats.totalGuests}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm">Total Attendees</h3>
            <p className="text-3xl font-bold">{stats.totalWithPlusOnes}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm">With +1</h3>
            <p className="text-3xl font-bold">{stats.totalGuests - stats.totalWithPlusOnes + stats.totalGuests}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Search guests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-3 py-2 border rounded"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border rounded"
              >
                <option value="submittedAt">Sort by Date</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Export CSV
            </button>
          </div>

          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">+1</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGuests.map((guest) => (
                <tr key={guest.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{guest.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{guest.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {guest.plusOne ? 'Yes' : 'No'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(guest.submittedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
```

---

## 8. Authentication Implementation

### 8.1 JWT Middleware

```javascript
// backend/src/middleware/auth.js
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await Admin.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};
```

### 8.2 Admin Model

```javascript
// backend/src/models/Admin.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  }
});

// Hash password before saving
adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
});

// Match password method
adminSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Admin', adminSchema);
```

---

## 9. Testing Strategy

### 9.1 Backend Tests

#### Unit Tests
- Model validation tests
- Controller function tests
- Middleware tests
- Utility function tests

#### Integration Tests
- API endpoint tests
- Database operation tests
- Socket.io event tests

#### Example Test
```javascript
// backend/tests/integration/rsvp.test.js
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
      .send({
        name: 'Test User',
        email: 'test@example.com',
        plusOne: true
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Test User');
  });

  it('should reject duplicate RSVP', async () => {
    await request(app)
      .post(`/api/events/${testEvent._id}/rsvp`)
      .send({
        name: 'Test User',
        email: 'test@example.com',
        plusOne: true
      });

    const res = await request(app)
      .post(`/api/events/${testEvent._id}/rsvp`)
      .send({
        name: 'Test User',
        email: 'test@example.com',
        plusOne: true
      });

    expect(res.status).toBe(409);
    expect(res.body.error).toBe('DUPLICATE_RSVP');
  });
});
```

### 9.2 Frontend Tests

#### Component Tests
- EventDetails component rendering
- RSVPForm validation
- GuestCountBadge WebSocket integration
- AdminDashboard authentication flow

#### Example Test
```javascript
// frontend/tests/unit/RSVPForm.test.jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RSVPForm from '../src/components/RSVPForm/RSVPForm';

describe('RSVPForm', () => {
  it('shows validation errors for empty fields', async () => {
    render(<RSVPForm eventId="test-event" />);
    
    fireEvent.click(screen.getByText('Submit RSVP'));
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const mockOnSuccess = jest.fn();
    render(<RSVPForm eventId="test-event" onSuccess={mockOnSuccess} />);
    
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.click(screen.getByText('Submit RSVP'));
    
    await waitFor(() => {
      expect(mockOnSuccess).toHaveBeenCalled();
    });
  });
});
```

### 9.3 E2E Tests (Cypress)

```javascript
// frontend/cypress/e2e/rsvp.cy.js
describe('RSVP Flow', () => {
  it('completes RSVP successfully', () => {
    cy.visit('/events/test-event');
    cy.get('[data-cy="event-name"]').should('contain', 'Test Event');
    
    cy.get('[data-cy="name-input"]').type('John Doe');
    cy.get('[data-cy="email-input"]').type('john@example.com');
    cy.get('[data-cy="plus-one-checkbox"]').check();
    cy.get('[data-cy="submit-rsvp"]').click();
    
    cy.get('[data-cy="success-message"]').should('be.visible');
    cy.get('[data-cy="guest-count"]').should('contain', '1');
  });
});
```

---

## 10. Docker Configuration

### 10.1 Backend Dockerfile

```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### 10.2 Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### 10.3 Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_ROOT_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
      MONGO_INITDB_DATABASE: event_management
    volumes:
      - mongodb_data:/data/db
    ports:
      - "27017:27017"

  backend:
    build: ./backend
    restart: always
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://${MONGO_ROOT_USER}:${MONGO_ROOT_PASSWORD}@mongodb:27017/event_management?authSource=admin
      JWT_SECRET: ${JWT_SECRET}
      FRONTEND_URL: ${FRONTEND_URL}
    depends_on:
      - mongodb
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build: ./frontend
    restart: always
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

---

## 11. Nginx Configuration

```nginx
# frontend/nginx.conf
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/rss+xml text/javascript;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";

    # React Router support
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api/ {
        proxy_pass http://backend:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket proxy
    location /socket.io/ {
        proxy_pass http://backend:5000/socket.io/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 12. Implementation Timeline

### Sprint 1 (Weeks 1-2): Foundation & Event Details

| Task | Description | Priority |
|------|-------------|----------|
| Project setup | Initialize backend and frontend projects | High |
| Database setup | MongoDB connection, models, indexes | High |
| Event API | GET /api/events/:id endpoint | High |
| Event Details Page | React component with responsive design | High |
| Basic styling | Tailwind CSS configuration | Medium |

### Sprint 2 (Weeks 3-4): RSVP & Real-time

| Task | Description | Priority |
|------|-------------|----------|
| RSVP API | POST /api/events/:id/rsvp endpoint | High |
| Form validation | Client and server-side validation | High |
| Duplicate prevention | Database unique index, error handling | High |
| Socket.io setup | WebSocket server configuration | High |
| Guest Count Badge | Real-time count display component | High |
| RSVP Form UI | Complete form with validation feedback | High |

### Sprint 3 (Weeks 5-6): Admin Dashboard

| Task | Description | Priority |
|------|-------------|----------|
| Admin auth | JWT authentication system | High |
| Admin API | Guest list, stats endpoints | High |
| Admin Dashboard UI | Login page, dashboard layout | High |
| Guest list table | Sortable, searchable table | High |
| CSV export | Export functionality | Medium |
| Pagination | Handle large guest lists | Medium |

### Sprint 4 (Week 7): Testing & Deployment

| Task | Description | Priority |
|------|-------------|----------|
| Unit tests | Backend and frontend unit tests | High |
| Integration tests | API and component integration | High |
| E2E tests | Complete user flow tests | Medium |
| Docker setup | Containerization | High |
| Nginx config | Reverse proxy setup | Medium |
| Documentation | README, API docs | Medium |

---

## 13. Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=24h
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure_password
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 14. Success Criteria

### Functional Requirements
- [ ] Event details page loads in < 2 seconds
- [ ] RSVP form validates all inputs correctly
- [ ] Duplicate RSVP prevention works 100%
- [ ] Live guest count updates within 5 seconds
- [ ] Admin authentication is secure
- [ ] Guest list displays all RSVPs accurately
- [ ] CSV export works correctly

### Non-Functional Requirements
- [ ] Page load time < 3 seconds
- [ ] API response time < 500ms
- [ ] Mobile responsive on all devices
- [ ] WCAG 2.1 AA accessibility compliance
- [ ] Test coverage > 80%
- [ ] Zero critical security vulnerabilities

### Performance Requirements
- [ ] Handles 1000+ RSVPs without performance degradation
- [ ] WebSocket reconnection works after network issues
- [ ] Graceful degradation when WebSocket unavailable

---

## 15. Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Duplicate RSVP race condition | High | Database unique index + application-level check |
| WebSocket connection drops | Medium | Polling fallback, reconnection logic |
| Large guest list performance | Medium | Pagination, indexed queries |
| Admin credential security | High | Bcrypt hashing, JWT with expiration |
| Cross-browser compatibility | Medium | Progressive enhancement, polyfills |

---

## 16. Next Steps

1. Review this implementation plan with stakeholders
2. Set up development environment
3. Initialize project repositories
4. Begin Sprint 1 implementation
5. Schedule regular progress reviews

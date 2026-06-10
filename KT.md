# Knowledge Transfer (KT) Document
## Event Management Application

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Feature-wise Breakdown](#feature-wise-breakdown)
   - [Guest Features](#guest-features)
   - [Admin Features](#admin-features)
   - [Real-time Features](#real-time-features)
   - [API Features](#api-features)
4. [Database Schema](#database-schema)
5. [Authentication & Authorization](#authentication--authorization)
6. [Testing Strategy](#testing-strategy)
7. [Deployment](#deployment)
8. [Common Issues & Troubleshooting](#common-issues--troubleshooting)

---

## Project Overview

The Event Management App is a full-stack RSVP management system that allows event organizers to create professional event pages and manage guest RSVPs with real-time updates.

**Purpose:** Replace Google Forms with a clean, professional RSVP solution that provides real-time attendance tracking and easy guest list management.

**Target Users:**
- **Event Organizers:** Need professional event pages and real-time attendance tracking
- **Guests:** Want a simple, intuitive RSVP experience

---

## Architecture

### Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18 + Vite | Component-based UI, fast development |
| **Styling** | Tailwind CSS | Responsive, modern design |
| **Backend** | Node.js + Express | REST API, server-side logic |
| **Database** | MongoDB (Mongoose) | Flexible document storage |
| **Real-time** | Socket.io | Live guest count updates |
| **Authentication** | JWT (JSON Web Tokens) | Secure admin access |
| **Testing** | Jest + Cypress | Unit, integration, and E2E tests |
| **Deployment** | Docker + Nginx | Containerization and web server |

### Project Structure

```
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── config/            # Database, Socket.io configuration
│   │   ├── controllers/       # Request handlers (business logic)
│   │   ├── middleware/        # Auth, validation middleware
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API route definitions
│   │   ├── services/          # Socket.io service
│   │   └── scripts/           # Database seeding
│   └── tests/                 # Unit & integration tests
├── frontend/                   # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page components
│   │   └── services/          # API client
│   └── tests/                 # Unit & E2E tests
├── docker-compose.yml         # Docker orchestration
└── README.md
```

---

## Feature-wise Breakdown

### 1. Guest Features

#### 1.1 Event Details Page
**File:** `frontend/src/pages/EventPage.jsx`, `frontend/src/components/EventDetails.jsx`

**Description:** Clean, professional page displaying event information.

**Functionality:**
- Displays event name, date, and venue prominently
- Shows event description if available
- Responsive design for mobile and desktop
- Accessible via `/events/:id` route

**User Flow:**
1. Guest receives event link (e.g., `http://localhost:3000/events/event-id`)
2. Page loads and fetches event details from API
3. Event information is displayed with clean typography
4. Guest can proceed to RSVP form

**API Endpoint:** `GET /api/events/:id`

---

#### 1.2 RSVP Form
**File:** `frontend/src/components/RSVPForm.jsx`

**Description:** Simple form for guests to submit their attendance.

**Functionality:**
- Collects guest name and email
- Optional "+1" checkbox (bring a guest)
- Client-side validation (required fields, email format)
- Server-side validation and duplicate check
- Success confirmation message
- Prevents duplicate RSVPs per email per event

**User Flow:**
1. Guest fills out name and email
2. Optionally checks "+1" if bringing a guest
3. Clicks "Submit RSVP"
4. Form validates input
5. Submits to backend API
6. Shows success message for 5 seconds
7. Live guest count updates automatically

**API Endpoint:** `POST /api/events/:id/rsvp`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "plusOne": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "RSVP submitted successfully",
  "data": {
    "id": "rsvp-id",
    "eventId": "event-id",
    "name": "John Doe",
    "email": "john@example.com",
    "plusOne": true,
    "submittedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Edge Cases Handled:**
- Invalid email format → Client & server validation
- Missing required fields → Form highlights errors
- Duplicate RSVP → Returns 409 with error message
- Event not found → Returns 404
- Event date passed → Returns 400 "RSVP is closed"
- Network failure → Shows error, allows retry

---

#### 1.3 Live Guest Count Badge
**File:** `frontend/src/components/GuestCountBadge.jsx`

**Description:** Real-time display of confirmed attendees.

**Functionality:**
- Shows total number of guests who RSVPed
- Updates in real-time when new RSVPs are submitted
- Uses Socket.io for live updates
- Falls back to polling if WebSocket unavailable
- Displays count with badge styling

**User Flow:**
1. Guest views event page
2. Badge shows current guest count
3. When another guest submits RSVP, count updates automatically
4. No page refresh needed

**Real-time Mechanism:**
- Frontend joins Socket.io room: `event-{eventId}`
- Backend broadcasts `guest-count-update` event to room
- All connected clients receive updated count

---

### 2. Admin Features

#### 2.1 Admin Login
**File:** `frontend/src/pages/AdminLogin.jsx`, `backend/src/controllers/adminController.js`

**Description:** Secure authentication for event organizers.

**Functionality:**
- Username/password authentication
- JWT token generation on successful login
- Token stored in localStorage
- Redirects to dashboard on success
- Shows generic error on failure (no user enumeration)

**Default Credentials:** `admin` / `admin123`

**User Flow:**
1. Admin navigates to `/admin`
2. Enters username and password
3. Clicks "Login"
4. Backend validates credentials
5. JWT token returned and stored
6. Redirected to `/admin/dashboard`

**API Endpoint:** `POST /api/admin/login`

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin"
}
```

**Security:**
- Password hashing with bcryptjs
- JWT signed with secret key
- Token expiration (default 24 hours)
- No password in response

---

#### 2.2 Admin Dashboard
**File:** `frontend/src/pages/AdminDashboard.jsx`

**Description:** Secure interface for organizers to view and manage guest list.

**Functionality:**
- Displays summary statistics (total guests, total attendees, with +1)
- Shows full guest list in table format
- Search/filter by name or email
- Sort by submission date or name
- Export guest list to CSV
- Logout functionality

**User Flow:**
1. Admin logs in
2. Dashboard loads with guest statistics
3. Guest list displayed in table
4. Admin can search or sort guests
5. Admin can export to CSV
6. Admin can logout

**Protected Route:** Requires valid JWT token in localStorage

**API Endpoints Used:**
- `GET /api/admin/events/:id/guests` - Fetch guest list
- `GET /api/admin/events/:id/export` - Export CSV

**Statistics Displayed:**
- **Total Guests:** Number of RSVP submissions
- **Total Attendees:** Guests + their +1s
- **With +1:** Guests who are bringing a plus one

---

#### 2.3 Guest List Management
**File:** `backend/src/controllers/adminController.js`

**Description:** Backend logic for fetching and managing guest data.

**Functionality:**
- Paginated guest list (default 50 per page)
- Search by name or email (case-insensitive)
- Sort by submission date or name
- Returns total count and pagination info
- CSV export functionality

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50)
- `search` - Search term for name/email

**Response:**
```json
{
  "totalGuests": 150,
  "totalWithPlusOnes": 175,
  "guests": [
    {
      "id": "rsvp-id",
      "name": "John Doe",
      "email": "john@example.com",
      "plusOne": true,
      "submittedAt": "2024-01-15T10:30:00.000Z"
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

### 3. Real-time Features

#### 3.1 Socket.io Integration
**File:** `backend/src/services/socketService.js`

**Description:** WebSocket service for live updates.

**Functionality:**
- Initializes Socket.io server with CORS configuration
- Handles client connections and disconnections
- Room-based event broadcasting
- Guest count updates broadcast to all connected clients

**Events:**
- `join-event` - Client joins event-specific room
- `guest-count-update` - Server broadcasts updated count

**Configuration:**
- CORS origin: `http://localhost:3000` (configurable via `FRONTEND_URL`)
- Methods: GET, POST

**How it works:**
1. Frontend connects to Socket.io server
2. Frontend joins room: `event-{eventId}`
3. When RSVP submitted, backend calculates new count
4. Backend broadcasts `guest-count-update` to room
5. All connected clients update their UI

---

### 4. API Features

#### 4.1 REST API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/events/:id` | Get event details | No |
| `GET` | `/api/events/:id/guest-count` | Get live guest count | No |
| `POST` | `/api/events/:id/rsvp` | Submit RSVP | No |
| `POST` | `/api/admin/login` | Admin authentication | No |
| `GET` | `/api/admin/events/:id/guests` | Get guest list | Yes (Admin) |
| `GET` | `/api/admin/events/:id/export` | Export CSV | Yes (Admin) |
| `GET` | `/api/health` | Health check | No |

#### 4.2 Middleware

**Authentication Middleware** (`backend/src/middleware/auth.js`)
- Protects admin routes
- Verifies JWT token from Authorization header
- Attaches admin user to request object
- Returns 401 if token invalid or missing

**Validation Middleware** (`backend/src/middleware/validation.js`)
- Validates request data
- Ensures required fields present
- Validates email format

---

## Database Schema

### Event Model
**File:** `backend/src/models/Event.js`

```javascript
{
  name: String (required, max 200 chars),
  date: Date (required),
  venue: String (required, max 500 chars),
  description: String (max 2000 chars),
  capacity: Number (min 1),
  timestamps: true // createdAt, updatedAt
}
```

### RSVP Model
**File:** `backend/src/models/RSVP.js`

```javascript
{
  eventId: ObjectId (ref: Event, required),
  name: String (required),
  email: String (required),
  plusOne: Boolean (default: false),
  submittedAt: Date,
  timestamps: true
}
```

**Indexes:**
- `eventId` + `email` (unique) - Prevents duplicate RSVPs

### Admin Model
**File:** `backend/src/models/Admin.js`

```javascript
{
  username: String (required, unique),
  password: String (required, hashed),
  timestamps: true
}
```

**Methods:**
- `matchPassword(enteredPassword)` - Compares hashed password

---

## Authentication & Authorization

### JWT Flow

1. **Login:** Admin sends credentials to `/api/admin/login`
2. **Verification:** Backend verifies username/password
3. **Token Generation:** JWT signed with `JWT_SECRET`
4. **Token Storage:** Frontend stores in localStorage
5. **Protected Requests:** Token sent in Authorization header
6. **Verification:** Middleware verifies token on protected routes

### Security Measures

- **Password Hashing:** bcryptjs with salt rounds
- **JWT Expiration:** Configurable (default 24h)
- **Token Storage:** localStorage (client-side)
- **CORS:** Configured to allow specific origins
- **Input Validation:** Server-side validation for all inputs
- **Duplicate Prevention:** Unique index on RSVP email per event

---

## Testing Strategy

### Backend Tests
**Location:** `backend/tests/`

**Unit Tests:**
- RSVP model validation
- Password hashing/matching

**Integration Tests:**
- Event CRUD operations
- RSVP submission flow
- Admin authentication
- Guest list retrieval

**Run Command:**
```bash
cd backend && npm test
```

### Frontend Tests
**Location:** `frontend/tests/`

**Unit Tests:**
- RSVPForm component validation
- Component rendering

**Run Command:**
```bash
cd frontend && npm test
```

### E2E Tests
**Location:** `frontend/cypress/`

**Test:** `rsvp.cy.js`
- Full RSVP submission flow
- Form validation
- Success message display

**Run Command:**
```bash
cd frontend && npx cypress run
```

---

## Deployment

### Docker Deployment
**File:** `docker-compose.yml`

**Services:**
- `frontend` - React app served by Nginx
- `backend` - Node.js API server
- `mongodb` - MongoDB database

**Quick Start:**
```bash
docker-compose up --build
```

**Access:**
- Frontend: http://localhost
- Backend API: http://localhost:5000

### Manual Deployment

**Backend:**
```bash
cd backend
npm install
npm run build  # if applicable
npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm run build
# Serve dist/ folder with Nginx or similar
```

---

## Common Issues & Troubleshooting

### MongoDB Connection Issues

**Symptom:** Backend fails to start with MongoDB connection error

**Solution:**
1. Ensure MongoDB is running: `sudo systemctl start mongod`
2. Check MongoDB status: `sudo systemctl status mongod`
3. Verify connection string in `.env` file
4. Check network/firewall settings

**Common Error:** `Failed to open /var/log/mongodb/mongod.log`
**Fix:**
```bash
sudo chown mongodb:mongodb /var/log/mongodb/
sudo chmod 755 /var/log/mongodb/
sudo rm -f /var/log/mongodb/mongod.log
sudo systemctl start mongod
```

### Port Conflicts

**Symptom:** "Port already in use" error

**Solution:**
- Backend default: 5000
- Frontend default: 3000
- MongoDB default: 27017
- Change ports in `.env` files if needed

### CORS Errors

**Symptom:** Frontend cannot connect to backend API

**Solution:**
- Ensure `FRONTEND_URL` in backend `.env` matches frontend URL
- Check CORS configuration in `backend/src/app.js`
- Verify proxy settings in `frontend/vite.config.js`

### JWT Token Issues

**Symptom:** "Not authorized" errors on admin routes

**Solution:**
- Ensure `JWT_SECRET` is set in backend `.env`
- Check token is stored in localStorage
- Verify token hasn't expired (default 24h)
- Clear localStorage and re-login

---

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=24h
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000
```

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `backend/src/app.js` | Express app setup, middleware, routes |
| `backend/src/config/database.js` | MongoDB connection |
| `backend/src/services/socketService.js` | Socket.io initialization |
| `backend/src/controllers/eventController.js` | Event API logic |
| `backend/src/controllers/rsvpController.js` | RSVP submission logic |
| `backend/src/controllers/adminController.js` | Admin auth & guest list |
| `backend/src/middleware/auth.js` | JWT verification |
| `frontend/src/App.jsx` | React router setup |
| `frontend/src/pages/EventPage.jsx` | Guest event page |
| `frontend/src/pages/AdminDashboard.jsx` | Admin dashboard |
| `frontend/src/components/RSVPForm.jsx` | RSVP form component |
| `frontend/src/components/GuestCountBadge.jsx` | Live count display |

---

## Development Workflow

1. **Start MongoDB:** `sudo systemctl start mongod`
2. **Install Dependencies:**
   ```bash
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```
3. **Configure Environment:** Copy `.env.example` to `.env` in both backend and frontend
4. **Seed Database:** `cd backend && npm run seed`
5. **Start Backend:** `cd backend && npm run dev`
6. **Start Frontend:** `cd frontend && npm run dev`
7. **Run Tests:** `npm test` in respective directories

---

*Last Updated: 2026-06-10*

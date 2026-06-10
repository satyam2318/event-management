# Event Management App

Full-stack event RSVP management system with real-time guest count updates.

## Prerequisites

- Node.js 18+
- MongoDB 6+ (running locally or via Docker)
- npm or yarn

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..

# Install frontend dependencies
cd frontend && npm install && cd ..
```

### 2. Configure Environment

```bash
# Backend environment (already configured with defaults)
cp backend/.env.example backend/.env

# Frontend environment (already configured with defaults)
cp frontend/.env.example frontend/.env
```

Default admin credentials: `admin` / `admin123`

**Note:** Copy `backend/.env.example` to `backend/.env` and ensure `ADMIN_USERNAME=admin` and `ADMIN_PASSWORD=admin123` are set before running `npm run seed`.

### 3. Seed Database

```bash
cd backend && npm run seed
```

This creates the admin user and a sample event.

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend && npm run dev
```
Server runs at http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend && npm run dev
```
App runs at http://localhost:3000

## Docker (Alternative)

```bash
docker-compose up --build
```

Access at http://localhost (frontend) and http://localhost:5000 (backend API).

## Test

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# E2E tests (requires dev servers running)
cd frontend && npx cypress run
```

## Project Structure

```
├── backend/          # Node.js + Express API
│   ├── src/
│   │   ├── config/       # Database, Socket.io
│   │   ├── controllers/  # Request handlers
│   │   ├── middleware/   # Auth, validation
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API routes
│   │   └── services/     # Socket.io service
│   └── tests/            # Unit & integration tests
├── frontend/         # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   └── services/     # API client
│   └── tests/            # Unit & E2E tests
├── docker-compose.yml
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/events` | Get all events | No |
| GET | `/api/events/:id` | Get event details | No |
| GET | `/api/events/:id/guest-count` | Get live guest count | No |
| POST | `/api/events/:id/rsvp` | Submit RSVP | No |
| POST | `/api/admin/login` | Admin login | No |
| GET | `/api/admin/events/:id/guests` | Get guest list | Yes |
| GET | `/api/admin/events/:id/export` | Export CSV | Yes |

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Event List | Browse all available events |
| `/events/:id` | Event Page | View event details and submit RSVP |
| `/admin` | Admin Login | Admin authentication |
| `/admin/dashboard` | Admin Dashboard | Manage guest list |

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Socket.io Client
- **Backend:** Node.js, Express, MongoDB, Socket.io, JWT
- **Testing:** Jest, React Testing Library, Cypress
- **Deployment:** Docker, Nginx

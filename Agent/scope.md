# Project Scope

This document defines the in-scope and out-of-scope items for the Event Management App project.

---

## In Scope

### Core Features

#### Event Details Page
- Display event name, date, and venue information
- Responsive design for all device sizes
- Clean, professional presentation
- SEO optimization for discoverability

#### RSVP Form
- Name field (required)
- Email field (required, with validation)
- +1 checkbox (optional)
- Form submission with success/error feedback
- Client-side and server-side validation

#### Live Guest Count Badge
- Real-time display of confirmed attendees
- WebSocket-based updates
- Polling fallback for older browsers
- Visual indicator of count changes

#### Admin Dashboard
- Secure authentication (JWT-based)
- Full guest list view
- Guest details: name, email, +1 status, submission date
- Sort and filter functionality
- CSV export capability

### Technical Scope

#### Frontend (React.js)
- Component-based architecture
- State management with Context or Redux
- Responsive UI with Tailwind CSS or Material UI
- Form handling and validation
- WebSocket integration for real-time updates

#### Backend (Node.js/Express)
- RESTful API endpoints
- MongoDB database integration
- Authentication middleware
- Real-time WebSocket server
- Input validation and sanitization

#### Database (MongoDB)
- Event collection
- Guest/RSVP collection
- Indexing for performance
- Data backup strategy

#### Deployment
- Docker containerization
- Nginx web server configuration
- Environment-based configuration
- Basic CI/CD setup

### Non-Functional Requirements

- **Performance:** Page load < 3 seconds, API response < 500ms
- **Security:** HTTPS, input validation, secure authentication
- **Accessibility:** WCAG 2.1 AA compliance
- **Testing:** Unit tests, integration tests, E2E tests (>80% coverage)
- **Documentation:** API docs, user guides, deployment instructions

### Project Management

- Requirements gathering and documentation
- Design mockups and prototypes
- Development sprints (agile methodology)
- Testing and quality assurance
- Deployment and go-live support
- Basic user training/documentation

---

## Out of Scope

### Features Not Included

#### Payment & Ticketing
- Payment processing integration
- Ticket generation and management
- Refund handling
- Pricing tiers or discounts

#### Communication
- Email notifications to guests
- SMS notifications
- Calendar invite integration
- Automated reminder emails

#### Advanced Guest Management
- Guest RSVP editing after submission
- Waitlist management
- Dietary restriction tracking
- Guest check-in at event
- QR code or barcode scanning

#### Multi-Event Support
- Multiple events on single platform
- Event templates
- Recurring events
- Event categories or tags

#### Advanced Analytics
- Detailed reporting dashboards
- Data visualization charts
- Export to formats other than CSV
- Historical data analysis

#### Social & Sharing
- Social media integration
- Share buttons
- Public guest list display
- Guest-to-guest messaging

#### Advanced Admin Features
- User role management
- Multi-admin support
- Audit logging
- Advanced filtering and search
- Bulk guest operations

### Technical Exclusions

#### Infrastructure
- Multi-region deployment
- Load balancing
- Advanced caching (Redis)
- CDN integration
- Auto-scaling

#### Security
- Two-factor authentication
- OAuth/SSO integration
- Field-level encryption
- Advanced session management
- Penetration testing

#### Monitoring
- Advanced logging infrastructure
- Performance monitoring tools
- Error tracking services (Sentry, etc.)
- Uptime monitoring services

#### Third-party Integrations
- Google Calendar integration
- Outlook integration
- Slack notifications
- Zapier integrations
- CRM integrations

### Operational Exclusions

- **Hosting:** Production hosting setup and management
- **Domain:** Custom domain registration and configuration
- **SSL Certificates:** Production SSL certificate management
- **Backup Management:** Automated backup scheduling
- **User Support:** Ongoing user support and helpdesk
- **Maintenance:** Post-deployment maintenance and updates
- **Training:** Extensive user training programs

---

## Assumptions

### Technical Assumptions
- Users have modern browsers (WebSocket support)
- Internet connectivity is available
- Single event per deployment (v1)
- Admin credentials are pre-configured

### Business Assumptions
- Event data is managed externally
- Guest data is for single-use (event)
- No regulatory compliance requirements (GDPR, etc.)
- Small to medium event sizes (< 10,000 guests)

---

## Dependencies

### External Dependencies
- MongoDB hosting service
- Node.js runtime environment
- React.js library
- Socket.io library
- Docker runtime

### Internal Dependencies
- Design assets and mockups
- Event data from organizer
- Admin credentials setup
- Testing environment

---

## Success Criteria

### Must Have (MVP)
- [ ] Event details page displays correctly
- [ ] RSVP form accepts valid submissions
- [ ] Live guest count updates in real-time
- [ ] Admin can view guest list
- [ ] All core features tested and working

### Nice to Have (Future)
- Email notifications
- Multi-event support
- Advanced analytics
- Social sharing
- Payment integration

---

## Change Control

Any changes to scope must be documented and approved through:
1. Change request submission
2. Impact analysis
3. Stakeholder approval
4. Updated timeline and budget assessment
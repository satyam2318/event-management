# Project Boundary

This document defines the clear boundaries for the Event Management App project, establishing what is included, excluded, and the constraints within which the project operates.

---

## Project Boundary Definition

```mermaid
flowchart LR
    A[Project Boundary] --> B[In Scope]
    A --> C[Out of Scope]
    A --> D[Constraints]
    
    B --> B1[Core Features]
    B --> B2[Technical]
    B --> B3[Non-functional]
    
    C --> C1[Future Features]
    C --> C2[Integrations]
    C --> C3[Operations]
    
    D --> D1[Time]
    D --> D2[Budget]
    D --> D3[Resources]
```

---

## In Scope (What We Build)

### Core Features - MVP

| Feature | Description | Priority |
|---------|-------------|----------|
| Event Details Page | Display name, date, venue | Must Have |
| RSVP Form | Name, email, +1 option | Must Have |
| Live Guest Count | Real-time attendee count | Must Have |
| Admin Dashboard | View full guest list | Must Have |

### Technical Implementation

| Component | Technology | Notes |
|-----------|------------|-------|
| Frontend | React.js | Component-based, responsive |
| Backend | Node.js + Express | REST API |
| Database | MongoDB | Document storage |
| Real-time | Socket.io | WebSocket with polling fallback |
| Auth | JWT | Secure admin access |
| Deployment | Docker | Containerized deployment |

### Quality Requirements

- Unit testing (>80% coverage)
- Integration testing
- E2E testing
- Code review process
- Documentation

---

## Out of Scope (What We Don't Build)

### Features - Future Releases

| Feature | Reason |
|---------|--------|
| Payment Integration | Not required for RSVP-only |
| Email Notifications | Can be added later |
| Multi-event Support | Single event focus for v1 |
| Calendar Integration | Out of scope for MVP |
| Social Sharing | Not a core requirement |
| Guest Editing | RSVPs are final in v1 |
| Waitlist Management | Not in current scope |

### Integrations

| Integration | Reason |
|-------------|--------|
| OAuth/SSO | Basic auth sufficient |
| SMS Gateway | Not required |
| CRM Systems | Out of scope |
| Analytics Tools | Not in MVP |
| Monitoring Services | Basic monitoring only |

### Operations

| Item | Reason |
|------|--------|
| Production Hosting | Client responsibility |
| Domain Management | Client responsibility |
| SSL Certificates | Client responsibility |
| Backup Management | Not in scope |
| Ongoing Support | Not included |
| Maintenance | Post-launch responsibility |

---

## Project Constraints

### Time Constraints

- **Development Phase:** 4-6 weeks
- **Testing Phase:** 1-2 weeks
- **Deployment:** 1 week
- **Total Timeline:** 6-9 weeks

### Resource Constraints

- **Team Size:** 1-2 developers, 1 designer, 1 QA
- **Infrastructure:** Shared development environment
- **Tools:** Open-source tools only
- **Budget:** Limited to development costs

### Technical Constraints

- **Browser Support:** Modern browsers only
- **Database:** Single MongoDB instance
- **Hosting:** Single server deployment
- **Scalability:** Up to 10,000 guests

### Business Constraints

- **Event Types:** Single event per deployment
- **User Roles:** Guest and Admin only
- **Data Retention:** Event-based (not permanent)
- **Compliance:** No specific regulatory requirements

---

## Success Boundaries

### Acceptance Criteria

| Module | Criteria | Status |
|--------|----------|--------|
| Event Details | Loads in < 2s, displays all info | Must Pass |
| RSVP Form | 100% validation, >80% completion | Must Pass |
| Live Count | Updates in < 5s, accurate | Must Pass |
| Admin Dashboard | Secure, loads in < 3s | Must Pass |

### Performance Boundaries

| Metric | Minimum | Target | Maximum |
|--------|---------|--------|---------|
| Page Load | 2s | 1.5s | 3s |
| API Response | 300ms | 200ms | 500ms |

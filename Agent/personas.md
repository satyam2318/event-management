# Event Management App - SDLC Personas

This document provides an overview of all personas involved in the Software Development Life Cycle (SDLC) for the Event Management App.

## Application Features

The Event Management App includes the following core features:

- **Event Details Page**: Display event information including name, date, and venue
- **RSVP Form**: Allow guests to RSVP with their name, email, and +1 option
- **Live Guest Count Badge**: Real-time display of confirmed attendees
- **Admin Dashboard**: View and manage the full guest list

## Personas Overview

| Persona | Role | Primary Responsibilities |
|---------|------|----------------------|
| [Guest](personas/guest.md) | End User | View event details, submit RSVP |
| [Admin](personas/admin.md) | Event Organizer | Manage guest list, view attendance |
| [Developer](personas/developer.md) | Technical | Implement features, maintain code quality |
| [QA](personas/qa.md) | Quality Assurance | Test functionality, ensure reliability |
| [Product Owner](personas/product-owner.md) | Product Management | Define requirements, prioritize features |
| [Designer](personas/designer.md) | UX/UI | Create user interfaces, ensure usability |
| [Project Manager](personas/project-manager.md) | Project Management | Coordinate team, track progress, manage risks |

## User Flow

```mermaid
flowchart TD
    A[Guest] --> B[View Event Details]
    B --> C[Submit RSVP]
    C --> D[Live Guest Count Updates]
    E[Admin] --> F[View Guest List]
    F --> G[Manage Attendees]
```

## Related Documentation

- [Guest Persona Details](personas/guest.md)
- [Admin Persona Details](personas/admin.md)
- [Developer Persona Details](personas/developer.md)
- [QA Persona Details](personas/qa.md)
- [Product Owner Persona Details](personas/product-owner.md)
- [Designer Persona Details](personas/designer.md)
- [Project Manager Persona Details](personas/project-manager.md)
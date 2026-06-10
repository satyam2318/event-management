# Guest Persona

## Overview

The **Guest** is the primary end-user of the Event Management App who attends events and interacts with the RSVP system.

## Profile

| Attribute | Details |
|-----------|---------|
| Name | Guest User |
| Role | Event Attendee |
| Technical Proficiency | Basic to Intermediate |
| Goals | Easily view event information and RSVP |
| Pain Points | Complex forms, unclear event details |

## User Story

> As a guest, I want to view event details and submit my RSVP so that I can confirm my attendance and bring a +1 if needed.

## Key Interactions

### 1. View Event Details Page

**Requirements:**
- See event name prominently displayed
- View event date in clear, readable format
- See venue information with address details
- Access event description and any special instructions

**Acceptance Criteria:**
- [ ] Event name is visible above the fold
- [ ] Date is displayed in user's local timezone
- [ ] Venue includes address and map link (if applicable)
- [ ] Page loads in under 2 seconds

### 2. Submit RSVP Form

**Form Fields:**
- **Name** (required): Full name of the guest
- **Email** (required): Valid email address for confirmation
- **+1 Option** (optional): Checkbox to indicate bringing a guest

**Acceptance Criteria:**
- [ ] All required fields are validated
- [ ] Email format is verified
- [ ] Form submission shows success confirmation
- [ ] User receives email confirmation (if implemented)

## User Journey Map

```mermaid
journey
    title Guest RSVP Journey
    section Discovery
      Receive Invitation: 5: Guest
      Open Event Link: 4: Guest
    section Information
      View Event Details: 5: Guest
      Check Date & Venue: 4: Guest
    section Action
      Fill RSVP Form: 3: Guest
      Submit Response: 4: Guest
    section Confirmation
      See Success Message: 5: Guest
      View Updated Guest Count: 4: Guest
```

## Success Metrics

- RSVP completion rate > 80%
- Form abandonment rate < 10%
- Average time to complete RSVP < 60 seconds
- Guest count badge updates within 5 seconds

## Edge Cases

- Guest tries to RSVP multiple times
- Guest enters invalid email format
- Guest submits form with missing required fields
- Guest accesses event after RSVP deadline
# Feature Specification: Live Location Tracking

**Feature Branch**: `014-live-location-tracking`
**Created**: 2026-01-21
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Employee Checks In (Hybrid)

As an Employee, I share my location.

**Acceptance Scenarios**:

1.  **Chat**: Send Live Location attachment.
2.  **Web**: On `TechnicianTrackingScreen` (Mobile view), click "Share Location" (using Browser Geolocation API).

### User Story 2 - Owner Tracking (Hybrid)

As an Owner, I want to see my fleet.

**Acceptance Scenarios**:

1.  **Chat**: "locate John".
2.  **Web (`TechnicianTrackingScreen`)**: View all employees on a live map. Click markers to see "Last Updated" and "Current Job".

### User Story 3 - ETA Inquiry

As a Customer, I want an ETA.

**Acceptance Scenarios**:

1.  **Chat**: Customer asks "When will you arrive?". System calculates ETA using live location.

## Requirements

### Functional Requirements

- **FR-001**: System MUST accept location via WhatsApp, SMS Links, AND Web Geolocation API.
- **FR-002**: `TechnicianTrackingScreen` (Web) MUST auto-refresh positions.
- **FR-003**: System MUST calculate ETA using ORS.

### Key Entities

- **User**: `current_latitude`, `current_longitude`.

## Success Criteria

- **Real-time**: Web map updates within 30s of new data.
- **Accuracy**: ETA within 5 mins margin.

# Feature Specification: Google Calendar

**Feature**: Google Calendar Integration
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Connect (Hybrid)

As a user, I want my schedule in GCal.

**Acceptance Scenarios**:

1.  **Web (`SettingsScreen`)**: Click "Connect Google Calendar". OAuth.
2.  **Chat**: "Connect calendar".

## Requirements

### Functional Requirements

- **FR-001**: System MUST support Google OAuth.
- **FR-002**: Web UI MUST show "Connected as..." status.

### Key Entities

- **User**: `gcal_creds`.

## Success Criteria

- **Sync**: Jobs appear in GCal.

# Feature Specification: QuickBooks Integration

**Feature**: QuickBooks Integration
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Connect (Hybrid)

As an Owner, I want to sync.

**Acceptance Scenarios**:

1.  **Web (`SettingsScreen`)**: Click "Connect to QuickBooks". OAuth Flow.
2.  **Chat**: "Connect QB".

### User Story 2 - Sync Status

As an Owner, I want to know if it's working.

**Acceptance Scenarios**:

1.  **Web**: Settings page shows "Last Sync: 1 hour ago. Status: Healthy".

## Requirements

### Functional Requirements

- **FR-001**: System MUST support QBO OAuth.
- **FR-002**: Web UI MUST show connection status and "Sync Now" button.

### Key Entities

- **Business**: `qb_tokens`.

## Success Criteria

- **Reliability**: Sync happens automatically.

# Feature Specification: Automatic Messaging

**Feature Branch**: `003-automatic-customer-messaging`
**Created**: 2026-01-14
**Status**: Draft
**Input**: Configurable auto-responses via Chat and Web UI.

## User Scenarios & Testing

### User Story 1 - Configure Triggers (Hybrid)

As a business owner, I want to set up auto-messages.

**Acceptance Scenarios**:

1.  **Web (`MessageTriggersScreen`)**: User toggles "Job Scheduled" trigger. Edits template: "Hi {name}, your job is set for {time}." Saves.
2.  **Chat**: "Enable scheduling notifications".

### User Story 2 - Smart Follow-up

As a system, I want to follow up on quotes.

**Acceptance Scenarios**:

1.  **Logic**: Quote sent -> Wait 48h -> No reply -> Send follow-up.
2.  **Web**: User can approve/reject pending smart follow-ups in a "Review" queue.

## Requirements

### Functional Requirements

- **FR-001**: System MUST support Event-Based Triggers (Job Booked, Scheduled, Paid).
- **FR-002**: `MessageTriggersScreen` (Web) MUST allow editing templates and toggling triggers.
- **FR-003**: System MUST support variable interpolation (`{name}`, `{time}`) in templates.

### Key Entities

- **TriggerConfig**: `event_type`, `enabled`, `template_text`.

## Success Criteria

- **Automation**: 100% of enabled triggers fire upon event.
- **Configurability**: User can change message text in Web UI without code deployment.

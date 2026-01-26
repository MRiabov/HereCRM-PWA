# Feature Specification: Workflow Defaults

**Feature**: Business Workflow Defaults
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Configure Defaults (Hybrid)

As an Owner, I want to set my style.

**Acceptance Scenarios**:

1.  **Web (`WorkflowSettingsScreen`)**: Toggle "Enable Invoicing". If Off, Invoice tabs disappear.
2.  **Chat**: "Disable invoices".

## Requirements

### Functional Requirements

- **FR-001**: `WorkflowSettingsScreen` (Web) MUST allow toggling features (Invoices, Quotes).
- **FR-002**: Web UI MUST adapt (hide/show menus) based on settings.

### Key Entities

- **Business**: `settings`.

## Success Criteria

- **Adaptability**: UI updates immediately upon setting change.

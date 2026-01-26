# Feature Specification: RBAC

**Feature Branch**: `017-strict-tool-level-rbac`
**Created**: 2026-01-21
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Restricted Access (Hybrid)

As an Employee, I cannot do admin tasks.

**Acceptance Scenarios**:

1.  **Chat**: "Send invoice". -> "Permission Denied".
2.  **Web**: `SettingsScreen` and `InvoiceScreen` are hidden or read-only.

## Requirements

### Functional Requirements

- **FR-001**: System MUST enforce roles (Owner, Manager, Employee).
- **FR-002**: Web UI MUST hide/disable components based on role.
- **FR-003**: API MUST reject unauthorized requests.

### Key Entities

- **User**: `role`.

## Success Criteria

- **Security**: Zero unauthorized actions.

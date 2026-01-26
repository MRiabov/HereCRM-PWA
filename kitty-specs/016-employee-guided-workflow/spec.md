# Feature Specification: Employee Guided Workflow

**Feature Branch**: `016-employee-guided-workflow`
**Created**: 2026-01-21
**Status**: Draft
**Input**: Guided workflow via Chat and Mobile PWA.

## User Scenarios & Testing

### User Story 1 - Daily Schedule (Hybrid)

As an Employee, I want my route.

**Acceptance Scenarios**:

1.  **Chat**: Morning "Shift Starter" message with summary.
2.  **Web (Mobile PWA)**: Dashboard shows "Today's Route" list with navigation buttons.

### User Story 2 - Job Completion (Hybrid)

As an Employee, I want to finish a job.

**Acceptance Scenarios**:

1.  **Chat**: "done #123".
2.  **Web**: Click "Complete Job" button on Job Detail.
3.  **Result**: Both trigger "Next Job" logic.

### User Story 3 - Employee Management (Web)

As an Owner, I want to manage staff.

**Acceptance Scenarios**:

1.  **Web (`TeamDispatch` / Settings)**: "Invite Employee" button -> Enter Phone.
2.  **Chat**: "Invite +123456".

## Requirements

### Functional Requirements

- **FR-001**: System MUST support "Shift Starter" via Chat Push.
- **FR-002**: Web UI MUST provide a "Field View" optimized for mobile (large buttons, map links).
- **FR-003**: `TeamDispatch` (Web) MUST allow Invite/Promote/Remove actions.

### Key Entities

- **Invitation**: Status tracking.

## Success Criteria

- **Mobile UX**: Web "Complete Job" interaction requires < 2 taps.
- **Sync**: Completing in Web immediately sends "Next Job" push notification (if configured) or updates Web View.

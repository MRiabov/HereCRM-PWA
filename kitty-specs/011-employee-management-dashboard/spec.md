# Feature Specification: Employee Schedule & Dispatch

**Feature Branch**: `011-employee-management-dashboard`
**Created**: 2026-01-20
**Status**: Draft
**Input**: Employee dispatch via Chat and Web Scheduler.

## User Scenarios & Testing

### User Story 1 - View Schedule (Hybrid)

As an Owner, I want to see who is doing what.

**Acceptance Scenarios**:

1.  **Chat**: "Show schedule" -> Text list of employees and jobs.
2.  **Web (`ScheduleScreen`)**: Calendar/Timeline view. Rows = Employees. Blocks = Jobs.

### User Story 2 - Assign Jobs (Hybrid)

As an Owner, I want to assign jobs.

**Acceptance Scenarios**:

1.  **Chat**: "Assign #123 to John".
2.  **Web**: Drag unassigned job from sidebar onto John's timeline row. Drop to assign.

### User Story 3 - Reassign/Move

As an Owner, I want to change plans.

**Acceptance Scenarios**:

1.  **Web**: Drag job from John's row to Mary's row.
2.  **Chat**: "Move #123 to Mary".

## Requirements

### Functional Requirements

- **FR-001**: `Job` entity MUST link to `employee_id`.
- **FR-002**: `ScheduleScreen` (Web) MUST support Drag-and-Drop assignment.
- **FR-003**: System MUST show "Unscheduled" jobs in a distinct list/sidebar.
- **FR-004**: Chat commands MUST allow assignment by ID.

### Key Entities

- **Job**: `employee_id`, `scheduled_time`.
- **User**: Role (Owner/Member).

## Success Criteria

- **Usability**: Drag-and-drop assignment updates DB instantly.
- **Clarity**: Schedule view clearly shows overlaps/conflicts (Web) or lists them (Chat).

# Feature Specification: Pipeline Progression

**Feature Branch**: `002-pipeline-progression`
**Created**: 2026-01-14
**Status**: Draft
**Input**: Pipeline management via Chat and Web Kanban.

## User Scenarios & Testing

### User Story 1 - Automatic Progression

As a user, I want customers to move stages automatically based on activity.

**Acceptance Scenarios**:

1.  **Job Creation**: Add Job -> Customer moves to "Converted Once".
2.  **Second Job**: Add 2nd Job -> Customer moves to "Converted Recurrent".

### User Story 2 - Visual Pipeline Management (Hybrid)

As a business owner, I want to see and manage my funnel.

**Acceptance Scenarios**:

1.  **Web (`PipelineScreen`)**: Displays Kanban board. User drags Customer card from "New Lead" to "Lost". System updates stage.
2.  **Chat**: "Show pipeline" -> Returns: "New Leads: 5, Converted: 12...".

### User Story 3 - Manual Updates

As a user, I want to manually update stages.

**Acceptance Scenarios**:

1.  **Chat**: "Move John to Lost".
2.  **Web**: Click "Change Stage" dropdown on Customer Profile.

## Requirements

### Functional Requirements

- **FR-001**: System MUST maintain `pipeline_stage`.
- **FR-002**: System MUST automate transitions (New -> Converted Once -> Converted Recurrent).
- **FR-003**: `PipelineScreen` (Web) MUST allow drag-and-drop stage changes.
- **FR-004**: System MUST support filtering customers by stage in Search.

### Key Entities

- **Customer**: `pipeline_stage`.

## Success Criteria

- **Automation**: 100% of job creations trigger stage updates.
- **Usability**: Pipeline breakdown visible in < 3 seconds via Web or Chat.

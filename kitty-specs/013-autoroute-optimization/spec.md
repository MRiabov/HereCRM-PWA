# Feature Specification: Autoroute Optimization

**Feature Branch**: `013-autoroute-optimization`
**Created**: 2026-01-21
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Run Autoroute (Hybrid)

As an Owner, I want optimal routes.

**Acceptance Scenarios**:

1.  **Chat**: "autoroute today" -> Returns text summary.
2.  **Web (`RoutePreviewScreen`)**: User clicks "Optimize Routes". System calculates and displays proposed routes on a Map.

### User Story 2 - Confirm Schedule

As an Owner, I want to apply the optimal route.

**Acceptance Scenarios**:

1.  **Web**: Click "Apply Schedule" button on `RoutePreviewScreen`.
2.  **Chat**: Reply "Confirmed".

## Requirements

### Functional Requirements

- **FR-001**: System MUST integrate with ORS for VRP.
- **FR-002**: `RoutePreviewScreen` (Web) MUST visualize the "Before" (Unassigned) and "After" (Proposed) states.
- **FR-003**: System MUST allow manual adjustments in Web UI before confirming (e.g. drag a job to a different person/order).

### Key Entities

- **Customer**: `availability_windows`.

## Success Criteria

- **Visual Feedback**: Map clearly shows the path order (1 -> 2 -> 3).
- **Control**: User can reject or modify the proposal in Web UI.

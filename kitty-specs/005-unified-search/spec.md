# Feature Specification: Unified Search

**Feature Branch**: `005-unified-search`
**Created**: 2026-01-15
**Status**: Draft
**Input**: Advanced search via Chat and Web Global Search.

## User Scenarios & Testing

### User Story 1 - Flexible Entity Search (Hybrid)

As a user, I want to find anything (Jobs, Customers) quickly.

**Acceptance Scenarios**:

1.  **Chat**: "Find John" -> Returns summary of John.
2.  **Web (`SearchScreen`)**: User types "John" in global search bar. Dropdown shows "Customers: John Doe", "Jobs: Fix sink for John". Click navigates to detail.

### User Story 2 - Proximity Search

As a user, I want to find nearby entities.

**Acceptance Scenarios**:

1.  **Chat**: "Customers near me".
2.  **Web (`ProximitySearchScreen`)**: Shows a Map View with pins for Customers/Jobs. User can draw a radius or filter by distance.

### User Story 3 - Detailed View

As a user, I want full details on demand.

**Acceptance Scenarios**:

1.  **Chat**: "Show John detailed".
2.  **Web**: Search result click opens full `ClientProfileScreen` or `JobDetailScreen`.

## Requirements

### Functional Requirements

- **FR-001**: `SearchService` MUST interpret natural language or keywords.
- **FR-002**: `SearchScreen` (Web) MUST provide real-time results (debounce).
- **FR-003**: System MUST support Geo-Search (Map View in Web, "near me" in Chat).
- **FR-004**: Results MUST be grouped by Entity Type.

### Key Entities

- **SearchService**: Orchestrator.

## Success Criteria

- **Accuracy**: Proximity search includes all entities within radius.
- **Performance**: Web search returns results < 300ms.

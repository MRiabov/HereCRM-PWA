# Feature Specification: Data Import & Export

**Feature Branch**: `007-customer-import-export`
**Created**: 2026-01-17
**Status**: Draft
**Input**: Bulk data management via Web UI.

## User Scenarios & Testing

### User Story 1 - Smart Import (Web)

As a user, I want to import CSVs.

**Acceptance Scenarios**:

1.  **Web (`DataManagementScreen`)**: Upload "clients.csv". System maps headers. User confirms. 100 clients added.

### User Story 2 - Export (Hybrid)

As a user, I want to download data.

**Acceptance Scenarios**:

1.  **Web**: Click "Export All" -> Download CSV.
2.  **Chat**: "Export customers" -> Returns link to CSV.

## Requirements

### Functional Requirements

- **FR-001**: Web UI MUST support File Upload (Drag & Drop).
- **FR-002**: System MUST use LLM/Heuristics to map columns.
- **FR-003**: Operations MUST be atomic (Batch import).

### Key Entities

- **ImportJob**: status, errors.

## Success Criteria

- **Usability**: Import 100 rows in < 1 min.

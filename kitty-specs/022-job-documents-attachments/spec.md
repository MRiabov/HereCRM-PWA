# Feature Specification: Documents

**Feature**: Job Documents
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Upload (Hybrid)

As a user, I want to attach files.

**Acceptance Scenarios**:

1.  **Chat**: Send Photo.
2.  **Web (`JobDetailScreen`)**: Drag & Drop file onto "Documents" section.

### User Story 2 - View

As a user, I want to see files.

**Acceptance Scenarios**:

1.  **Web**: Gallery view in `JobDetailScreen`.

## Requirements

### Functional Requirements

- **FR-001**: Web UI MUST support Multi-file Upload.
- **FR-002**: Web UI MUST provide File Preview (Image/PDF).

### Key Entities

- **Document**: `url`.

## Success Criteria

- **Ease**: Upload < 5s.

# Feature Specification: Product Assistant

**Feature Branch**: `008-intelligent-product-assistant`
**Created**: 2026-01-18
**Status**: Draft
**Input**: Help via Chat and Web Side-panel.

## User Scenarios & Testing

### User Story 1 - How-To (Hybrid)

As a user, I want help.

**Acceptance Scenarios**:

1.  **Chat**: "How do I add a lead?" -> Returns guide.
2.  **Web**: Click "Help" FAB. Side panel opens. Search "Lead". Shows snippets from manual.

### User Story 2 - Troubleshooting

As a user, I want to know why something failed.

**Acceptance Scenarios**:

1.  **Chat**: "Why did that fail?". Assistant explains.

## Requirements

### Functional Requirements

- **FR-001**: System MUST index `manual.md` for RAG.
- **FR-002**: Web UI MUST provide an embedded Assistant interface (Chat widget).

### Key Entities

- **Manual**: Markdown content.

## Success Criteria

- **Helpfulness**: Answers derived from manual.

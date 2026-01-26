# Feature Specification: Broadcast Marketing

**Feature Branch**: `023-broadcast-marketing-campaigns`
**Created**: 2026-01-22
**Status**: Draft
**Input**: Mass messaging via Web UI Wizard.

## User Scenarios & Testing

### User Story 1 - Create Campaign (Hybrid)

As an Owner, I want to blast a message.

**Acceptance Scenarios**:

1.  **Chat**: "Send 20% off to Dublin customers".
2.  **Web (`CampaignWizard`)**:
    - **Step 1**: Select Audience (Filter by Location: Dublin).
    - **Step 2**: Choose Channel (WhatsApp).
    - **Step 3**: Draft Message.
    - **Step 4**: Review (Cost, Count).
    - **Step 5**: Confirm.

### User Story 2 - Safety Gate

As a system, I want to prevent accidents.

**Acceptance Scenarios**:

1.  **Chat**: Requires typed "CONFIRM BLAST".
2.  **Web**: "Slide to Confirm" or distinct button state after review.

## Requirements

### Functional Requirements

- **FR-001**: System MUST use Unified Search for segmentation.
- **FR-002**: Web UI MUST provide a Wizard flow for Campaign creation.
- **FR-003**: System MUST calculate and display estimated cost before sending.

### Key Entities

- **Campaign**: `audience_filter`, `message_content`, `status`, `sent_count`.

## Success Criteria

- **Safety**: No accidental sends.
- **Accuracy**: Segment count matches Search results.

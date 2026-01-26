# Feature Specification: Quotations

**Feature Branch**: `012-conversational-quotations`
**Created**: 2026-01-20
**Status**: Draft
**Input**: Quote management via Chat and Web UI.

## 1. Overview

The Quotations system allows business owners to send formal price proposals to customers. It supports creation via Natural Language (Chat) or structured Web Forms. Accepted quotes become Jobs.

## 2. User Scenarios & Testing

### User Story 1 - Generate Quote (Hybrid)

As a business owner, I want to create a professional quote.

**Acceptance Scenarios**:

1.  **Chat**: "Send quote to John, 10 windows, $50".
2.  **Web (`NewQuoteScreen`)**: User selects Customer, adds Line Items (from Catalog), adds expiry date. Clicks "Save & Send".

### User Story 2 - Customer Confirmation

As a customer, I want to accept a quote easily.

**Acceptance Scenarios**:

1.  **Text**: Reply "Confirm".
2.  **Web Link**: Click link in message -> Opens "Quote Acceptance Page" (Public View) -> Click "Accept".
3.  **Owner Web UI**: In `QuotesScreen`, Owner can manually mark a quote as "Accepted" if customer confirmed verbally.

### User Story 3 - Promote Request to Quote

As a business owner, I want to turn a request into a quote.

**Acceptance Scenarios**:

1.  **Chat**: "Promote request #123 to quote".
2.  **Web**: On `RequestDetailScreen`, click "Create Quote". Pre-fills description.

## 3. Requirements

### Functional Requirements

- **FR-001**: System MUST support `Quote` entity with statuses: DRAFT, SENT, ACCEPTED, REJECTED, EXPIRED.
- **FR-002**: `QuotesScreen` (Web) MUST allow Kanban or List view of quotes.
- **FR-003**: `NewQuoteScreen` (Web) MUST support full editing of line items and taxes.
- **FR-004**: System MUST generate public confirmation links.
- **FR-005**: Acceptance (via any channel) MUST trigger Job creation.

### Key Entities

- **Quote**: `id`, `customer_id`, `line_items`, `total_amount`, `status`, `external_link`, `job_id`.

## 4. Success Criteria

- **Conversion**: Acceptance -> Job creation happens instantly.
- **Flexibility**: Users can edit a Draft quote in Web UI before sending it, even if started via Chat.

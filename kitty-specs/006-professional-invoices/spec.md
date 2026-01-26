# Feature Specification: Professional Invoices

**Feature Branch**: `006-professional-invoices`
**Created**: 2026-01-17
**Status**: Draft
**Input**: Invoice generation and sending via Chat and Web UI.

## User Scenarios & Testing

### User Story 1 - Send Invoice (Hybrid)

As a user, I want to generate and send an invoice for a completed job using the most convenient interface.

**Acceptance Scenarios**:

1.  **Chat**: "Send invoice to John". System finds last job, generates PDF, sends link/file to user.
2.  **Web (`InvoiceScreen`)**: User views list of Unpaid Invoices. Selects one. Clicks "Send via WhatsApp" or "Send via Email".
3.  **Web (`NewInvoiceScreen`)**: User manually creates an invoice (independent of a job or modifying a job's invoice). Adds items. Clicks "Save & Send".

### User Story 2 - Prevent Duplicate Invoices

As a business owner, I want to be warned if I try to send an invoice for a job that has already been invoiced.

**Acceptance Scenarios**:

1.  **Chat**: "Invoice already exists..." warning.
2.  **Web**: `NewInvoiceScreen` checks if Job ID is already linked to an active Invoice. Displays warning banner.

### User Story 3 - Professional PDF Styling

As a business owner, I want the invoices to look professional.

**Acceptance Scenarios**:

1.  **System**: Uses a standardized HTML->PDF template.
2.  **Web**: `InvoiceScreen` offers a "Preview PDF" button to see the document before sending.

### User Story 4 - Custom Payment Link

As a business owner, I want to add my own payment link.

**Acceptance Scenarios**:

1.  **Settings**: User configures `payment_link` in `SettingsScreen`.
2.  **Output**: PDF and Web View of Invoice include a "Pay Now" button.

## Requirements

### Functional Requirements

- **FR-001**: System MUST identify the target job/customer.
- **FR-002**: System MUST generate a PDF file.
- **FR-003**: `InvoiceScreen` (Web) MUST allow viewing, downloading (PDF), and sharing (WhatsApp/Email) of invoices.
- **FR-004**: `NewInvoiceScreen` (Web) MUST allow creating an invoice from scratch or converting a Job to an Invoice.
- **FR-005**: System MUST warn about duplicates in both Chat and Web.
- **FR-006**: System MUST support "Pay Now" button if `payment_link` is configured.

### Key Entities

- **Invoice**: `id`, `job_id`, `created_at`, `file_location`, `status` (DRAFT, SENT, PAID, VOID), `payment_link`.

## Success Criteria

- **Efficiency**: "One click" send from Web UI or "One command" from Chat.
- **Safety**: 100% duplicate warning coverage.
- **Visuals**: PDF matches the preview shown in Web UI.

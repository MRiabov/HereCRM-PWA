# Feature Specification: Stripe Integration

**Feature**: Stripe Payment Integration
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Onboarding (Hybrid)

As an Owner, I want to collect payments.

**Acceptance Scenarios**:

1.  **Web (`SettingsScreen`)**: Click "Connect Stripe". Redirect to Stripe Connect. Return to Web. "Connected".
2.  **Chat**: "Setup payments".

### User Story 2 - Pay Invoice

As a customer, I want to pay online.

**Acceptance Scenarios**:

1.  **Link**: Click "Pay Now" on Invoice PDF/Web View.

## Requirements

### Functional Requirements

- **FR-001**: System MUST integrate with Stripe Connect.
- **FR-002**: Web UI MUST provide "Connect" flow.
- **FR-003**: Invoices MUST include payment links.

### Key Entities

- **Business**: `stripe_account_id`.

## Success Criteria

- **Onboarding**: Successful OAuth flow.

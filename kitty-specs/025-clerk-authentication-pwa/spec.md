# Feature Specification: Clerk Auth

**Feature ID**: 025
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Login (Web)

As a user, I want to log in securely.

**Acceptance Scenarios**:

1.  **Web (`LoginScreen`)**: Use Clerk (Email/Google/Phone). Redirect to Dashboard.

### User Story 2 - Register from Chat (Hybrid)

As a new user, I want to join via WhatsApp.

**Acceptance Scenarios**:

1.  **Chat**: Send message. Bot replies with Clerk Signup Link.
2.  **Web**: User completes signup. Webhook links Clerk ID to Phone.
3.  **Chat**: User can now interact.

## Requirements

### Functional Requirements

- **FR-001**: Web UI MUST use Clerk components.
- **FR-002**: System MUST link Chat Identity (Phone) with Clerk Identity.

### Key Entities

- **User**: `clerk_id`.

## Success Criteria

- **Security**: All API routes protected.

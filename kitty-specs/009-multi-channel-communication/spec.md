# Feature Specification: Multi-channel Communication

**Feature Branch**: `009-multi-channel-communication`
**Created**: 2026-01-19
**Status**: Draft
**Input**: Unified inbox handling WhatsApp, SMS, Email.

## User Scenarios & Testing

### User Story 1 - Unified Inbox (Hybrid)

As a user, I want to see all messages in one place.

**Acceptance Scenarios**:

1.  **Web (`ChatScreen`)**: Sidebar lists conversations. Icons indicate channel (WhatsApp/SMS/Email).
2.  **Chat**: Not applicable (the chat interface itself is the channel).

### User Story 2 - Channel Switching

As a user, I want to reply via the best channel.

**Acceptance Scenarios**:

1.  **Web**: In `ChatScreen`, replying to an Email thread defaults to Email. User can switch dropdown to "Send SMS" if phone is known.

### User Story 3 - Auto-Confirmation

As a system, I want to confirm actions on costly channels.

**Acceptance Scenarios**:

1.  **SMS**: User sends "Book". System waits 45s. If no "Cancel", executes.
2.  **Web**: Visual countdown or "Processing..." status in Chat UI.

## Requirements

### Functional Requirements

- **FR-001**: System MUST support TextGrid (SMS), Postmark (Email), and WhatsApp.
- **FR-002**: `ChatScreen` (Web) MUST render threads from all channels.
- **FR-003**: System MUST support "Auto-Confirmation" logic for high-latency channels.

### Key Entities

- **User**: `email`, `phone`, `preferred_channel`.

## Success Criteria

- **Latency**: Messages appear in Web Inbox < 2s.
- **Context**: Threading is maintained correctly for Email.

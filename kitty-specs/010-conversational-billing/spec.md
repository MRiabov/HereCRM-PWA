# Feature Specification: Billing & Subscription Management

**Feature Branch**: `010-conversational-billing`
**Created**: 2026-01-20
**Status**: Draft
**Input**: Billing management via Chat and Web Dashboard.

## User Scenarios & Testing

### User Story 1 - View Billing Status (Hybrid)

As a business owner, I want to check my subscription status and usage.

**Acceptance Scenarios**:

1.  **Chat**: "billing" -> Returns summary text: "Plan: Pro. Seats: 5. Credits: 450/1000."
2.  **Web (`BillingScreen`)**: Displays a dashboard with:
    - Current Plan Card (Tier, Price/mo).
    - Usage Gauge (Message Credits).
    - Active Add-ons List.
    - "Manage Subscription" button (Stripe Portal).

### User Story 2 - Upgrade/Addons (Hybrid)

As a user, I want to add seats or features easily.

**Acceptance Scenarios**:

1.  **Chat**: "Add 2 seats" -> Returns Stripe Link.
2.  **Web**: `BillingScreen` lists available Add-ons (e.g., "Campaign Messaging"). User clicks "Activate", confirms payment via Stripe integration.

### User Story 3 - Tool Scope Enforcement

As the system, I want to restrict tools based on the active plan.

**Acceptance Scenarios**:

1.  **Chat**: User tries "Blast message". System checks if "Campaign Addon" is active. If not, denies access: "Please upgrade to use this feature."
2.  **Web**: Restricted menu items (e.g., "Campaigns") are either hidden or shown with a "Lock" icon/Upgrade tooltip.

### User Story 4 - Message Credits

As a user, I want to track and top-up my message credits.

**Acceptance Scenarios**:

1.  **Web**: `BillingScreen` shows a "Top Up" button for credits.
2.  **Chat**: "Buy 1000 credits".

## Requirements

### Functional Requirements

- **FR-001**: System MUST support `BILLING` state in Chat.
- **FR-002**: `BillingScreen` (Web) MUST display real-time usage stats.
- **FR-003**: System MUST enforce RBAC/Scope for features based on subscription.
- **FR-004**: System MUST integrate with Stripe for payments (checkout links).
- **FR-005**: Web UI MUST provide visual cues (locked icons) for unavailable features.

### Key Entities

- **BusinessSubscription**: `seat_limit`, `active_addons`, `message_credits`, `stripe_customer_id`.

## Success Criteria

- **Visibility**: Users can see usage in < 1s via Web Dashboard.
- **Monetization**: "Upgrade" flow works seamlessly from both Chat and Web.
- **Enforcement**: 100% of non-entitled requests are blocked.

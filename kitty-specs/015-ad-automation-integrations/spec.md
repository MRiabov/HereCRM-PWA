# Feature Specification: Ad Automation & Integrations

**Feature Branch**: `015-ad-automation-integrations`
**Created**: 2026-01-21
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Lead Ingestion (API)

As a Marketer, I want leads to appear automatically.

**Acceptance Scenarios**:

1.  **Setup**: Generate API Key in Web UI (`IntegrationSettings`).
2.  **Action**: Zapier posts to `/api/v1/integrations/leads`.
3.  **Result**: Customer created in DB. Appears in `PipelineScreen` as "New Lead".

### User Story 2 - Conversion Reporting (Meta CAPI)

As an Owner, I want to track ROI.

**Acceptance Scenarios**:

1.  **Setup**: Configure Pixel ID in Web UI.
2.  **Action**: Mark Job as "Booked" in Web or Chat.
3.  **Result**: System sends "Schedule" event to Meta.

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide API Key management in Web UI.
- **FR-002**: System MUST expose Inbound Webhooks for Leads.
- **FR-003**: System MUST support Outbound Webhooks (Generic & Meta CAPI).

### Key Entities

- **IntegrationConfig**: `api_keys`, `meta_pixel_id`.

## Success Criteria

- **Security**: Invalid API keys rejected.
- **Visibility**: Failed webhook attempts logged and visible in Web UI.

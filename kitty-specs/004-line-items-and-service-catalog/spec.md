# Feature Specification: Line Items & Service Catalog

**Feature Branch**: `004-line-items-and-service-catalog`
**Created**: 2026-01-14
**Status**: Draft
**Input**: Management of job line items and service catalog via Chat and Web UI.

## User Scenarios & Testing

### User Story 1 - Intelligent Job Creation (Hybrid)

As a user, I want to add jobs with detailed line items using either natural language or a structured web interface.

**Acceptance Scenarios**:

1.  **Chat**: "Add job for John, Window Clean, $50" -> System infers 1 Line Item ($50).
2.  **Web (`NewJobScreen`)**: User clicks "Add Line Item", selects "Window Clean" from dropdown (populated from Catalog). Unit Price auto-fills from Catalog default ($5). User adjusts Quantity to 10. Total updates to $50.

### User Story 2 - Manage Service Catalog (Priority: P2)

As an admin, I want to manage a catalog of services (Name, Default Price) so that I can standardize pricing.

**Acceptance Scenarios**:

1.  **Web (`ServiceCatalogScreen`)**: User views list of services. Clicks "Add Service". Enters "Gutter Clean", $50. Saves.
2.  **Chat**: "Add service Gutter Clean $50" (Admin only command).
3.  **Usage**: New jobs in Web or Chat can now use "Gutter Clean" with default $50 price.

### User Story 3 - View Job Details with Line Items

As a user, I want to see the breakdown of line items when viewing a job/quote.

**Acceptance Scenarios**:

1.  **Chat**: "Show job #123" -> Returns table text: "1. Window Clean x10 @ $5 = $50".
2.  **Web (`JobDetailScreen` / `InvoiceScreen`)**: Displays a formatted table of line items.

## Requirements

### Functional Requirements

- **FR-001**: System MUST allow CRUD operations for `Service` entity via `ServiceCatalogScreen` (Web) and Admin Chat commands.
- **FR-002**: `Job` entity MUST support a collection of `LineItem`s.
- **FR-003**: `NewJobScreen` (Web) MUST support adding/removing multiple line items and auto-calculating totals.
- **FR-004**: `NewJobScreen` (Web) MUST provide autocomplete/dropdown for Line Item Description based on the Service Catalog.
- **FR-005**: Chat Parser MUST infer Quantity/Unit Price from text input.
- **FR-006**: System MUST prioritize explicit user input over defaults.

### Key Entities

- **Service**: Catalog item. Attributes: `id`, `name`, `default_price`, `description`.
- **LineItem**: Instance on a job. Attributes: `description` (snapshot), `quantity`, `unit_price`, `total_price`, `service_id`.

## Success Criteria

- **Web Usability**: Adding 3 line items in Web UI takes < 30 seconds.
- **Inference**: Chat correctly parses "12 windows for $50" (Qty 12, Total $50).
- **Consistency**: Catalog updates in Web are immediately available for Chat inference.

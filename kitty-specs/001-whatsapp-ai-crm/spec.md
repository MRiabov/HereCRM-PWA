# Feature Specification: Hybrid AI CRM (WhatsApp + PWA)

**Feature**: Hybrid AI CRM
**Status**: Draft
**Mission**: software-dev

## 1. Overview

A lightning-fast, hybrid CRM living across a Progressive Web App (PWA) and WhatsApp. It is designed for busy individuals and small teams to manage jobs, customers, and schedules using both natural language commands (Chat) and a rich visual interface (Web). The system is multi-tenant.

## 2. Functional Requirements

### 2.1. Onboarding & Auth

- **Self-Serve Creation**: The first time a phone number interacts with the bot, check if it belongs to an existing business. If not, create a new "Business" entity and make this user the Owner.
- **Web Login**: Users can log in to the PWA (`LoginScreen.jsx`) using their credentials or via a magic link sent to their WhatsApp/SMS.
- **Team Management**: Business Owners can add other users to their business by sending a phone number via chat or using the Team Management screen in the PWA.
- **Multi-Tenancy**: All data is scoped to the Business.

### 2.2. Core Data Operations (Hybrid)

The system supports both LLM-powered text operations and structured web forms.

- **Add Job**:
  - **Chat**: Input "add John, fix leaky faucet, 086123123". Action: Create Job record.
  - **Web**: User navigates to `NewJobScreen`. Fills form with Client Info (Search/Create), Address (with Map Preview), Line Items (from Catalog), and Instructions.
  - **Sync**: Jobs created in Web appear in Chat history/search.

- **Add Lead/Client**:
  - **Chat**: "add lead John, 085123123".
  - **Web**: `NewCustomerScreen` or inline via `NewJobScreen`.

- **Schedule**:
  - **Chat**: "schedule 085123123 at 14:00".
  - **Web**: Drag-and-drop on `ScheduleScreen` (Calendar View).

- **Store Request**:
  - **Chat**: "add request: john wanted his windows cleaned".
  - **Web**: `NewRequestScreen` or "Incoming Requests" inbox.

### 2.3. Querying & Search

- **Natural Language Search (Chat)**:
  - "show jobs for customer with 086..."
  - "who did we schedule on 14:00 today?"
- **Visual Search (Web)**:
  - `SearchScreen` provides global search across Jobs, Customers, and Requests.
  - Filter by Status, Date, and Tags.

### 2.4. User Experience

- **Feedback**: Every mutating command must return a confirmation.
- **Undo/Edit**:
  - **Chat**: "undo", "edit last".
  - **Web**: Standard Edit/Delete buttons on screens (`JobDetailScreen`, etc.).
- **Configurable Messaging**: System messages configurable via YAML.

### 2.5. Security & Safety

- **Rate Limiting**: On public webhooks.
- **Input Validation**: Both in LLM parsing and Web Form validation (`NewJobScreen` validation logic).
- **Multi-Tenant Isolation**: Strict enforcement at API level.

## 3. Data Model (Conceptual)

- **Business**: [ID, Name, Settings, CreatedAt]
- **User**: [ID, Phone, Role, BusinessID]
- **Customer**: [ID, Name, Phone, Address, Location, BusinessID]
- **Job**: [ID, CustomerID, Location, LineItems, Status, BusinessID]
- **Request**: [ID, Content, Status, BusinessID]

## 4. User Scenarios

### Scenario 1: Quick Entry via Chat

1. **User** (on road) sends: "Add: Sarah Smith, 555-0100, 123 Maple St, Window Cleaning $150"
2. **System** creates Customer & Job.
3. **System** replies: `✔ Job added: Sarah Smith - 123 Maple St - $150`

### Scenario 2: Detailed Entry via Web

1. **User** (in office) opens `NewJobScreen`.
2. **User** searches for "Sarah Smith", selects her.
3. **User** adds line items from Service Catalog.
4. **User** uses Map Preview to verify location.
5. **User** clicks "Create Job".

### Scenario 3: Hybrid Workflow

1. **User** creates job via Chat.
2. **User** later opens PWA `ScheduleScreen` to drag-and-drop the job to a specific time slot.
3. **System** sends confirmation to User via Chat: "Job for Sarah rescheduled to 2pm".

## 5. Success Criteria

- **Parsing Accuracy**: >95% for standard chat commands.
- **Web Parity**: All core actions (Create Job/Customer) available in PWA.
- **Latency**: < 3 seconds for chat responses.

## 6. Assumptions & Risks

- **WhatsApp API**: Existing setup.
- **PWA Offline**: Basic offline capabilities for viewing schedule (future scope).

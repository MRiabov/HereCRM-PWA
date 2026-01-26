# Feature Specification: Expenses & Payroll

**Feature Branch**: `021-expenses-payroll-ledger`
**Created**: 2026-01-22
**Status**: Draft
**Mission**: software-dev

## User Scenarios & Testing

### User Story 1 - Log Expense (Hybrid)

As an Owner, I want to track costs.

**Acceptance Scenarios**:

1.  **Chat**: "Spent $50 on gas".
2.  **Web (`LogExpenseScreen`)**: Upload Receipt photo. Enter Amount, Category. Link to Job (optional).

### User Story 2 - Payroll Ledger

As an Owner, I want to pay staff.

**Acceptance Scenarios**:

1.  **Web (`FinanceScreen`)**: View "Payroll Ledger" tab. See balance for John. Click "Record Payout".

## Requirements

### Functional Requirements

- **FR-001**: `LogExpenseScreen` (Web) MUST support Receipt Upload.
- **FR-002**: `FinanceScreen` (Web) MUST show Ledger balances.

### Key Entities

- **Expense**: `image_url`.

## Success Criteria

- **Accuracy**: Ledger balances match job inputs.

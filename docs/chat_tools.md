# Chat Tool Field Requirements & Descriptions (Total: 27)

This document lists every chat tool that currently requires a custom UI card design.

## Employee Tools (7)

1. **Add Request (`AddRequestTool`)**
   - **Description**: Store a general request or note.
   - **Fields**: `description` (Required), `customer_name`, `customer_phone`, `time`.

2. **Status Update (`SendStatusTool`)**
   - **Description**: Send a status update like "On my way" to a customer.
   - **Fields**: `query` (Required: customer/next), `status_type` (Required), `message_content`.

3. **Start Job (`StartJobTool`)**
   - **Description**: Start the timer for a specific job.
   - **Fields**: `job_id` (Required).

4. **Log Expense (`AddExpenseTool`)** (Missing in cardMap but exists in backend)
   - **Description**: Record a business expense (fuel, parts, etc.).
   - **Fields**: `amount` (Required), `description` (Required), `category`, `job_id`.

5. **Check In (`CheckInTool`)**
   - **Description**: Start the daily shift.
   - **Fields**: None.

6. **Check Out (`CheckOutTool`)**
   - **Description**: End the daily shift.
   - **Fields**: None.

7. **Leave Business (`LeaveBusinessTool`)**
   - **Description**: For an employee to leave the current business organization.
   - **Fields**: None.

---

## Manager Tools (7)

1. **Locate Employee (`LocateEmployeeTool`)**
   - **Description**: Find a tech's current location or list all techs.
   - **Fields**: `employee_name` (Optional).

2. **Assign Job (`AssignJobTool`)**
   - **Description**: Assign a job to a specific employee.
   - **Fields**: `job_id` (Required), `assign_to_name` (Required).

3. **Pipeline Summary (`GetPipelineTool`)**
    - **Description**: View the sales funnel health.
    - **Fields**: None.

4. **Update Stage (`UpdateCustomerStageTool`)**
    - **Description**: Move a customer to a different pipeline stage (e.g., 'Lost').
    - **Fields**: `query` (Required), `stage` (Required).

5. **Convert Request (`ConvertRequestTool`)**
    - **Description**: Turn a fuzzy request into a specific quote or job.
    - **Fields**: `query` (Required), `action` (Required), `time`.

6. **Mass Broadcast (`MassEmailTool`)**
    - **Description**: Send a campaign to many customers at once.
    - **Fields**: `subject` (Required), `body` (Required), `recipient_query`, `channel`.

7. **Send Invoice (`SendInvoiceTool`)**
    - **Description**: Prepare and dispatch an invoice to a customer.
    - **Fields**: `query` (Required), `force_regenerate`.

---

## Owner & Admin Tools (13)

1. **Update Setting (`UpdateSettingsTool`)**
    - **Description**: Change a specific business setting (e.g., timezone).
    - **Fields**: `setting_key` (Required), `setting_value` (Required).

2. **Add Service (`AddServiceTool`)**
    - **Description**: Add a new service type to the product catalog.
    - **Fields**: `name` (Required), `price` (Required).

3. **Edit Service (`EditServiceTool`)**
    - **Description**: Update pricing or name of a catalog service.
    - **Fields**: `original_name` (Required), `new_name`, `new_price`.

4. **Delete Service (`DeleteServiceTool`)**
    - **Description**: Remove a service from the catalog.
    - **Fields**: `name` (Required).

5. **Billing Status (`GetBillingStatusTool`)**
    - **Description**: Check current plan limits and usage.
    - **Fields**: None.

6. **Manage Employees (`ManageEmployeesTool`)**
    - **Description**: Access hiring/roles/availability features.
    - **Fields**: `action` (Required), `details`.

7. **Promote User (`PromoteUserTool`)**
    - **Description**: Change an employee to a manager role.
    - **Fields**: `employee_query` (Required).

8. **Dismiss User (`DismissUserTool`)**
    - **Description**: Revoke a user's access to the business.
    - **Fields**: `employee_query` (Required).

9. **Exit Data Management (`ExitDataManagementTool`)**
    - **Description**: Exit the administrative data management mode.
    - **Fields**: None.

10. **Get Workflow Settings (`GetWorkflowSettingsTool`)**
    - **Description**: View current invoicing/quoting logic.
    - **Fields**: None.

11. **Update Workflow Settings (`UpdateWorkflowSettingsTool`)**
    - **Description**: Change how invoices or quotes are triggered.
    - **Fields**: `invoicing`, `quoting`, `payment_timing`, `enable_reminders`.

12. **QuickBooks Integration (`ConnectQuickBooksTool`, `DisconnectQuickBooksTool`)**
    - **Description**: Connect or disconnect accounting software.
    - **Fields**: None.

13. **QuickBooks Sync Status (`GetSyncStatusTool`)**
    - **Description**: Check details of the last synchronization.
    - **Fields**: None.

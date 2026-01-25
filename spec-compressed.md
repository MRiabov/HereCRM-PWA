# LLM-powered CRM

### Text-first AI CRM

This is a text-first CRM designed to manage jobs, customers, and schedules entirely within WhatsApp using natural language processing. The system features multi-tenant isolation, allowing business owners to onboard themselves, invite team members, and manage data scoped strictly to their business. Key operations include adding jobs and leads, scheduling appointments, and performing natural language or geographic searches for records. The user experience focuses on speed and simplicity, providing single-line confirmations for every action with immediate "undo" or "edit" options.

### Pipeline Progression Logic

This feature implements an automated sales funnel that categorizes customers into stages like "Not Contacted," "Converted Once," and "Lost" based on their activity. The system automatically transitions customers to higher stages as jobs are created, while also allowing users to manually update terminal statuses such as "Not Interested" via chat commands. Business owners can query the pipeline to see grouped breakdowns and filter search results by stage to track the health of their funnel. This infrastructure ensures data consistency without manual overhead, providing high-level visibility for follow-ups.

### Automatic Customer Messaging

The goal of this feature is to enable businesses to send automated notifications to customers via WhatsApp or SMS based on specific event triggers. It utilizes an asynchronous message queue and an event bus to handle triggers such as "Job Booked," "On my way," and "Daily Schedule" updates. By decoupling event subscribers, the system allows for flexible multi-channel support and ad-hoc manual messaging. This automation reduces the administrative burden of manually updating customers for routine service changes.

### Line Items & Service Catalog

This feature introduces structured pricing through a service catalog, allowing the system to automatically infer line item details like quantity and unit price from free-form text. Users can manage a standardized catalog of services and default prices through a dedicated settings menu, while still allowing for ad-hoc items during job creation. Historical jobs preserve their specific line item data even if the master catalog is updated later, ensuring data integrity for accounting. This enables detailed job breakdowns and transparency for customers regarding what they are being charged for.

### Unified Search

The Unified Search service provides a central functionality that uses an LLM to identify whether a user is looking for a job, customer, request, or service. It supports proximity searching using OpenStreetMap to find records near the user or a specific address, which is critical for field logistics. The service handles complex filtering by attributes like phone numbers, dates, or pipeline stages, and offers a "detailed" keyword for extended record views. Results are formatted concisely to fit WhatsApp message limits, with automatic truncation or pagination for large result sets.

### Professional Invoices

This feature enables the generation of professional PDF invoices from completed job data using HTML/CSS templates. The system identifies the last billable job for a customer via natural language and includes safeguards to prevent sending duplicate invoices for the same work. It integrates with the Stripe Tax API to calculate accurate taxes based on location and supports custom payment links for improved cash flow. Once generated, invoices are stored persistently and can be shared directly with customers via their preferred messaging channel.

### Customer Data Import & Export

This module provides a dedicated "Data Management" screen for bulk operations, allowing users to import legacy data from CSV, Excel, or JSON formats. The system uses an LLM to intelligently map non-standard file headers to the CRM schema and ensures atomic imports where errors result in a complete rollback to prevent corruption. For data retrieval, it supports natural language export queries, enabling users to request specific subsets of data like "customers in Dublin added last week". These tools are strictly separated from daily workflows to prevent accidental bulk modifications.

### Intelligent Product Assistant

The assistant acts as an interactive help layer that uses RAG (Retrieval-Augmented Generation) over the product manual to provide "How-To" guidance. Beyond standard documentation, it can troubleshoot user interactions by analyzing recent message history and metadata to explain why a specific prompt might have failed. It adapts its response length based on the active communication channel and helps users discover available commands. This reduces onboarding friction and builds user trust by providing immediate, contextual support.

### Multi-channel Communication

This feature refactors the user identity model to support engagement across SMS (Twilio), Email (Postmark), and WhatsApp simultaneously. It includes an "Auto-Confirmation Strategy" for higher-latency channels where pending actions are automatically executed after 45 seconds if no objection is received. The system also provides a generic webhook for external platforms to inject leads or messages directly into the CRM. Per-channel configurations allow businesses to set different message length limits and behavioral defaults for each medium.

### Conversational Billing & Addons

This monetization layer allows business owners to manage their subscription, expand user seats, and purchase feature addons (like "Employee Management") through chat. It uses a "Scope" enforcement mechanism to gate premium tools, ensuring they are only accessible to businesses with the appropriate active addons. The feature also tracks usage for overage billing, such as charging for messages sent beyond the base tier limit. Automated payment links and Stripe webhooks ensure that purchased features are provisioned immediately without manual intervention.

### Employee Management Dashboard

This dashboard provides a consolidated text view listing all employees' daily schedules alongside unassigned pending jobs. Business owners can use natural language commands to assign or move jobs between employees, helping to distribute work efficiently. The system differentiates between "Owner" and "Member" roles to restrict these management tools to authorized personnel. By providing visibility into team availability, it simplifies the process of dispatching and re-routing field staff.

### Conversational Quotations

The quotation system allows users to send formal price proposals to customers using natural language before a job is booked. Quotes infer line items from the service catalog and can be confirmed by the customer via text reply or an external website link. Upon acceptance, the system automatically transitions the quote into a billable Job record and notifies the owner. This workflow includes tax calculations via Stripe Tax and supports promoting standard customer requests into formal quotes for review.

### Autoroute Optimization

This optimization engine automatically generates the most efficient schedule for multiple employees by minimizing travel time between job locations. It interfaces with OpenRouteService to solve Vehicle Routing Problems (VRP) while respecting customer availability windows and employee start locations. Before applying changes, the system provides a preview of the proposed routes and total distances for the owner to confirm. Once confirmed, the system atomically updates all job assignments and scheduled times in the database.

### Live Location Tracking

This feature enables real-time field tracking by allowing employees to share their live location or a Google Maps pin via WhatsApp or SMS. The system uses this data to provide customers with instant, accurate ETAs for their service appointments based on current driving conditions. Business owners can also use "locate" commands to view an employee's last known position on a map for dispatch oversight. This reduces customer inquiries by proactively identifying the en-route technician and their estimated arrival time.

### Ad Automation & Integrations

This integration layer automates lead ingestion from external sources like landing pages and reports successful bookings back to ad platforms. It features native Meta Conversions API (CAPI) support to send "Job Booked" events, helping ad algorithms optimize for actual revenue. The feature also includes a generic outbound webhook system with cryptographic signatures so third-party tools (like Zapier) can securely react to business events. All inbound API endpoints are protected by an API Key scheme to ensure only authorized traffic can create records.

### Employee Guided Workflow

Designed as a companion to the management dashboard, this workflow provides field employees with a guided daily route and job details. Employees receive a morning overview with Google Maps navigation links and are prompted with service-specific reminders and upsell nudges. Simple text commands like "done #123" allow employees to quickly update job statuses, which then triggers the system to push details for their next stop. This convenience layer reduces the need for employees to manually check dashboards while they are on-site.

### Strict Tool-Level RBAC

This security feature scopes all LLM-executable tools to specific user roles: OWNER, MANAGER, and EMPLOYEE. An execution interceptor verifies permissions against a configuration file before any tool is run, returning friendly "Permission Denied" messages when unauthorized actions are attempted. The system also enforces a "Persona" disclaimer, where the assistant reminds non-owners of their restricted access when they discuss sensitive data. This prevents unauthorized administrative actions, such as exporting customer lists or modifying billing, by lower-level staff.

### Stripe Payment Integration

This feature uses Stripe Connect to allow businesses to collect payments directly through the CRM. Business owners can onboard via a guided OAuth flow, after which they can generate invoices containing embedded Stripe Checkout links. The system automatically tracks the status of these payments through webhooks, updating both the invoice and job records to "PAID" upon success. It leverages Stripe's hosted infrastructure for security, ensuring compliance with business details on every generated PDF.

### Business Workflow Defaults

This feature allows business owners to customize the system's behavior to match their operational reality, such as choosing between manual or automatic invoicing. Settings control UI visibility and tool availability—for example, a business that never sends quotes can hide all quote-related tabs and buttons. These preferences are stored on the business model and influence defaults, such as whether jobs are automatically marked as "paid on spot". This adaptability ensures that the CRM remains clean and relevant for different industries and regional practices.

### QuickBooks Accounting Integration

The QuickBooks integration automates the synchronization of financial data including invoices, payments, customers, and services. It performs hourly batch updates to ensure accounting records remain accurate for tax reporting without manual data entry. The system maintains a mapping between local records and QuickBooks IDs to prevent duplicate entries and includes robust retry logic for API failures. Business owners can view a detailed sync log to monitor the status of their financial data and troubleshoot any validation errors.

### Expenses & Payroll Ledger

This comprehensive financial module allows for manual expense tracking and job-linked cost allocation to calculate true job profitability. It includes a payroll ledger that automatically calculates employee wages based on commission, hourly, or fixed-daily models. Employees can "Check In" and "Start Job" via text to provide the raw data for these calculations, while owners can record payouts to clear balances. This closes the financial loop from job revenue to operational expenses and employee payouts.

### Job Documents & Attachments

This feature allows customers and business owners to securely upload, store, and retrieve documents such as images, PDFs, and external cloud links related to specific jobs. Files are captured across multiple channels including WhatsApp, SMS, and Email, and are automatically associated with the most recent active job or the customer profile. All uploads are stored in private object storage and accessed via secure, time-limited presigned URLs, ensuring that sensitive job documentation is both easily accessible to authorized users and protected from unauthorized access.

### Broadcast Marketing Campaigns

The Broadcast Marketing module shifts the CRM from a reactive to a proactive tool by enabling business owners to send mass messages to targeted customer segments. Utilizing the Unified Search service, owners can identify specific groups—such as customers in a particular city or those who received a specific service—and reach them via WhatsApp or Email. To prevent accidental mass-spamming, the system includes a strict "Blast Protocol" that requires explicit typed confirmation before executing any large-scale campaign, providing a safe way to generate on-demand work during slow periods.

### Google Calendar Integration

This integration provides a one-way synchronization of scheduled jobs from the CRM to individual users' personal Google Calendars. Field workers and owners can view their daily assignments natively within their preferred calendar apps, with events automatically created, updated, or moved as jobs are scheduled or reassigned. Authentication is handled individually per user via a secure OAuth flow, allowing for a personalized view of the schedule while maintaining a strict boundary where calendar changes do not modify the core CRM data.

### Clerk Authentication & User Management

This feature implements robust authentication and multi-tenant authorization using Clerk, modeling businesses as Organizations and employees as Users. A specialized registration flow intercepts messages from unknown numbers on CRM control channels, prompting potential business users to verify their identity via a Clerk sign-up link before they can interact with the system. This ensures that only authorized personnel can access or modify business data, while maintaining a seamless transition between messaging interfaces and secure web-based management.

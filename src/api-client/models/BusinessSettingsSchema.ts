/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoicingWorkflow } from './InvoicingWorkflow';
import type { JobCreationDefault } from './JobCreationDefault';
import type { PaymentTiming } from './PaymentTiming';
import type { QuotingWorkflow } from './QuotingWorkflow';
export type BusinessSettingsSchema = {
    workflow_invoicing?: (InvoicingWorkflow | null);
    workflow_quoting?: (QuotingWorkflow | null);
    workflow_payment_timing?: (PaymentTiming | null);
    workflow_tax_inclusive?: (boolean | null);
    workflow_include_payment_terms?: (boolean | null);
    workflow_enable_reminders?: (boolean | null);
    workflow_show_whatsapp_button?: (boolean | null);
    workflow_job_creation_default?: JobCreationDefault;
    workflow_distance_unit?: (string | null);
    payment_link?: (string | null);
    default_city?: string;
    default_country?: string;
    quickbooks_connected: boolean;
    quickbooks_last_sync?: string;
    stripe_connected: boolean;
    seat_count: number;
    billing_cycle_anchor?: string;
};

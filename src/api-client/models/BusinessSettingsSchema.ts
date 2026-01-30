/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DistanceUnit } from './DistanceUnit';
import type { InvoicingWorkflow } from './InvoicingWorkflow';
import type { JobCreationDefault } from './JobCreationDefault';
import type { MarketingSettingsSchema } from './MarketingSettingsSchema';
import type { MessengerSettingsSchema } from './MessengerSettingsSchema';
import type { PaymentTiming } from './PaymentTiming';
import type { QuotingWorkflow } from './QuotingWorkflow';
export type BusinessSettingsSchema = {
    workflow_invoicing: (InvoicingWorkflow | null);
    workflow_quoting: (QuotingWorkflow | null);
    workflow_payment_timing: (PaymentTiming | null);
    workflow_tax_inclusive: (boolean | null);
    workflow_include_payment_terms: (boolean | null);
    workflow_enable_reminders: (boolean | null);
    workflow_show_whatsapp_button: (boolean | null);
    workflow_pipeline_quoted_stage: boolean;
    workflow_job_creation_default?: (JobCreationDefault | null);
    workflow_distance_unit?: (DistanceUnit | null);
    workflow_auto_quote_followup: boolean;
    workflow_quote_followup_delay_hrs: number;
    workflow_auto_review_requests: boolean;
    workflow_review_request_delay_hrs: number;
    workflow_review_link?: (string | null);
    payment_link?: (string | null);
    default_city?: (string | null);
    default_country?: (string | null);
    default_tax_rate?: (number | null);
    quickbooks_connected: boolean;
    quickbooks_last_sync?: (string | null);
    stripe_connected: boolean;
    seat_count: number;
    invite_code?: (string | null);
    billing_cycle_anchor?: (string | null);
    marketing_settings?: (MarketingSettingsSchema | null);
    messenger_settings?: (MessengerSettingsSchema | null);
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoiceStatus } from './InvoiceStatus';
import type { LineItemCreate } from './LineItemCreate';
export type InvoiceCreate = {
    job_id: number;
    force_regenerate?: boolean;
    invoice_number?: (string | null);
    status: InvoiceStatus;
    issued_at?: (string | null);
    due_date?: (string | null);
    notes?: (string | null);
    items?: (Array<LineItemCreate> | null);
};


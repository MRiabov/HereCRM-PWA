/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LineItemCreate } from './LineItemCreate';
export type InvoiceCreate = {
    job_id: number;
    force_regenerate?: boolean;
    invoice_number?: (string | null);
    issued_at?: (string | null);
    due_date?: (string | null);
    notes?: (string | null);
    items?: (Array<LineItemCreate> | null);
};


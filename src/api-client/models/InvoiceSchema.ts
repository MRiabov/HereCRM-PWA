/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoiceStatus } from './InvoiceStatus';
export type InvoiceSchema = {
    id: number;
    job_id: number;
    total_amount: number;
    status: InvoiceStatus;
    created_at: string;
    public_url: string;
    customer_name?: (string | null);
    payment_link?: (string | null);
};

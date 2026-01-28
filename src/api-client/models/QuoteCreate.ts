/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuoteStatus } from './QuoteStatus';
export type QuoteCreate = {
    customer_id: number;
    title?: (string | null);
    location?: (string | null);
    notes?: (string | null);
    items: Array<Record<string, any>>;
    total_amount?: (number | null);
    status?: QuoteStatus;
};


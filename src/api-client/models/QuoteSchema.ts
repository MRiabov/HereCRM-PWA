/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerSchema } from './CustomerSchema';
import type { QuoteLineItemSchema } from './QuoteLineItemSchema';
import type { QuoteStatus } from './QuoteStatus';
export type QuoteSchema = {
    id: number;
    customer_id: number;
    quote_number?: (string | null);
    total_amount: number;
    status: QuoteStatus;
    external_token: string;
    public_url?: (string | null);
    created_at: string;
    items?: Array<QuoteLineItemSchema>;
    customer?: (CustomerSchema | null);
};


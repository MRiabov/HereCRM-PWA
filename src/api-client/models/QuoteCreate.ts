/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuoteStatus } from './QuoteStatus';
export type QuoteCreate = {
    customer_id: number;
    status?: QuoteStatus;
    items: Array<Record<string, any>>;
};

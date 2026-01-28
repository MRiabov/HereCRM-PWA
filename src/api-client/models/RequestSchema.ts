/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerSchema } from './CustomerSchema';
import type { RequestStatus } from './RequestStatus';
export type RequestSchema = {
    id: number;
    status: RequestStatus;
    created_at: string;
    customer_id?: (number | null);
    description: string;
    urgency: string;
    expected_value?: (number | null);
    expected_line_items?: (string | null);
    follow_up_date?: (string | null);
    customer_details?: (Record<string, any> | null);
    customer?: (CustomerSchema | null);
};

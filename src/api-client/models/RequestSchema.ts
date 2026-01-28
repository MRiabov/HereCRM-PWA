/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerDetailsSchema } from './CustomerDetailsSchema';
import type { CustomerSchema } from './CustomerSchema';
import type { LineItemSchema } from './LineItemSchema';
import type { RequestStatus } from './RequestStatus';
import type { Urgency } from './Urgency';
export type RequestSchema = {
    id: number;
    description: string;
    status: RequestStatus;
    urgency: Urgency;
    expected_value?: (number | null);
    subtotal?: number;
    tax_amount?: number;
    tax_rate?: number;
    follow_up_date?: (string | null);
    customer_id?: (number | null);
    customer_details?: (CustomerDetailsSchema | null);
    created_at: string;
    customer?: (CustomerSchema | null);
    line_items?: Array<LineItemSchema>;
};


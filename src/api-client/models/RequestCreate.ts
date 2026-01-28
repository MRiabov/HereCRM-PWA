/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerDetailsSchema } from './CustomerDetailsSchema';
import type { LineItemCreate } from './LineItemCreate';
import type { Urgency } from './Urgency';
export type RequestCreate = {
    customer_id?: (number | null);
    description: string;
    urgency?: Urgency;
    expected_value?: (number | null);
    subtotal?: (number | null);
    tax_amount?: (number | null);
    tax_rate?: (number | null);
    items?: (Array<LineItemCreate> | null);
    follow_up_date?: (string | null);
    customer_details?: (CustomerDetailsSchema | null);
};


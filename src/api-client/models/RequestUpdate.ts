/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LineItemCreate } from './LineItemCreate';
import type { RequestStatus } from './RequestStatus';
import type { Urgency } from './Urgency';
export type RequestUpdate = {
    description?: (string | null);
    status?: (RequestStatus | null);
    urgency?: (Urgency | null);
    expected_value?: (number | null);
    subtotal?: (number | null);
    tax_amount?: (number | null);
    tax_rate?: (number | null);
    items?: (Array<LineItemCreate> | null);
    follow_up_date?: (string | null);
    customer_id?: (number | null);
};


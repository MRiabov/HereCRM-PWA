/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobStatus } from './JobStatus';
import type { LineItemCreate } from './LineItemCreate';
export type JobCreate = {
    customer_id: number;
    description?: (string | null);
    status?: JobStatus;
    scheduled_at?: (string | null);
    value?: (number | null);
    location?: (string | null);
    employee_id?: (number | null);
    estimated_duration?: (number | null);
    postal_code?: (string | null);
    items?: (Array<LineItemCreate> | null);
};


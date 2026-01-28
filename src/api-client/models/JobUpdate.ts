/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobStatus } from './JobStatus';
import type { LineItemCreate } from './LineItemCreate';
export type JobUpdate = {
    description?: (string | null);
    status?: (JobStatus | null);
    scheduled_at?: (string | null);
    value?: (number | null);
    employee_id?: (number | null);
    estimated_duration?: (number | null);
    location?: (string | null);
    postal_code?: (string | null);
    items?: (Array<LineItemCreate> | null);
};


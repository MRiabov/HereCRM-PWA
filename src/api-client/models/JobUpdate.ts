/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobStatus } from './JobStatus';
export type JobUpdate = {
    description?: (string | null);
    status?: JobStatus;
    scheduled_at?: (string | null);
    value?: (number | null);
    employee_id?: (number | null);
    estimated_duration?: number;
};

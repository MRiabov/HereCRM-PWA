/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobStatus } from './JobStatus';
export type JobCreate = {
    customer_id: number;
    description: string;
    status?: JobStatus;
    scheduled_at?: (string | null);
    value?: (number | null);
    location?: (string | null);
    employee_id?: number;
    estimated_duration?: number;
};

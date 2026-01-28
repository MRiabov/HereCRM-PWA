/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerSchema } from './CustomerSchema';
import type { JobStatus } from './JobStatus';
import type { LineItemSchema } from './LineItemSchema';
import type { UserSchema } from './UserSchema';
export type JobSchema = {
    id: number;
    description?: (string | null);
    status: JobStatus;
    scheduled_at: (string | null);
    value?: (number | null);
    location?: (string | null);
    latitude?: (number | null);
    longitude?: (number | null);
    paid?: boolean;
    estimated_duration?: number;
    begun_at?: (string | null);
    total_actual_duration_seconds?: number;
    customer: (CustomerSchema | null);
    employee?: (UserSchema | null);
    line_items?: Array<LineItemSchema>;
};


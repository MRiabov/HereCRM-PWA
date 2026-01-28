/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobSchema } from './JobSchema';
export type RoutingStep = {
    job_id: number;
    arrival_time?: (string | null);
    departure_time?: (string | null);
    distance_to_next?: (number | null);
    duration_to_next?: (number | null);
    job: JobSchema;
};

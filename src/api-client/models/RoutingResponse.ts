/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobSchema } from './JobSchema';
import type { RouteSchema } from './RouteSchema';
import type { RoutingMetrics } from './RoutingMetrics';
export type RoutingResponse = {
    date: string;
    metrics: RoutingMetrics;
    routes: Array<RouteSchema>;
    unassigned_jobs: Array<JobSchema>;
};


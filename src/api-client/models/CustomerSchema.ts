/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PipelineStage } from './PipelineStage';
export type CustomerSchema = {
    id: number;
    name?: (string | null);
    first_name?: (string | null);
    last_name?: (string | null);
    company_name?: (string | null);
    phone?: (string | null);
    email?: (string | null);
    street?: (string | null);
    city?: (string | null);
    postal_code?: (string | null);
    latitude?: (number | null);
    longitude?: (number | null);
    pipeline_stage: PipelineStage;
    job_count?: number;
    total_value?: number;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PipelineStage } from './PipelineStage';
export type CustomerSchema = {
    id: number;
    name: string;
    phone?: (string | null);
    email?: (string | null);
    street?: (string | null);
    city?: (string | null);
    pipeline_stage: PipelineStage;
    postal_code?: (string | null);
    latitude?: (number | null);
    longitude?: (number | null);
};

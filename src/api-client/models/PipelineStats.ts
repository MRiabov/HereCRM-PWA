/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PipelineStageStats } from './PipelineStageStats';
export type PipelineStats = {
    /**
     * Map of pipeline stage to stats object
     */
    pipeline_breakdown: Record<string, PipelineStageStats>;
};


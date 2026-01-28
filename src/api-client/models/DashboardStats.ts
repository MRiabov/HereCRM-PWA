/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type DashboardStats = {
    revenue_monthly: number;
    active_leads_count: number;
    leads_need_followup: number;
    /**
     * Map of pipeline stage to count
     */
    pipeline_breakdown: Record<string, number>;
};


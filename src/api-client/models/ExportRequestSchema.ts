/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExportFormat } from './ExportFormat';
import type { ExportStatus } from './ExportStatus';
export type ExportRequestSchema = {
    id: number;
    query: string;
    format: ExportFormat;
    status: ExportStatus;
    public_url?: (string | null);
    error_log?: (string | null);
    created_at: string;
};


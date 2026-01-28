/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SyncLogStatus } from './SyncLogStatus';
export type ImportJobSchema = {
    id: number;
    filename?: (string | null);
    record_count: number;
    status: SyncLogStatus;
    created_at: string;
    completed_at?: (string | null);
};


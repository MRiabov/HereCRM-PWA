/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExpenseCategory } from './ExpenseCategory';
export type ExpenseSchema = {
    id: number;
    description?: (string | null);
    category: ExpenseCategory;
    amount: number;
    created_at: string;
    receipt_url?: (string | null);
    job_id?: (number | null);
};


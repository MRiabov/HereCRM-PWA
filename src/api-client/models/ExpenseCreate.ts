/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExpenseCategory } from './ExpenseCategory';
export type ExpenseCreate = {
    amount: number;
    category: ExpenseCategory;
    description?: (string | null);
    job_id?: (number | null);
    vendor?: (string | null);
    date?: (string | null);
};


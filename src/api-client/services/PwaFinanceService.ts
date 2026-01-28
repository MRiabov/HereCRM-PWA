/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExpenseSchema } from '../models/ExpenseSchema';
import type { LedgerEntrySchema } from '../models/LedgerEntrySchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaFinanceService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Expenses
     * @param search
     * @returns ExpenseSchema Successful Response
     * @throws ApiError
     */
    public listExpensesApiV1PwaFinanceExpensesGet(
        search?: (string | null),
    ): CancelablePromise<Array<ExpenseSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/finance/expenses/',
            query: {
                'search': search,
            },
        });
    }
    /**
     * Get Ledger Entries
     * @returns LedgerEntrySchema Successful Response
     * @throws ApiError
     */
    public getLedgerApiV1PwaFinanceLedgerGet(): CancelablePromise<Array<LedgerEntrySchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/finance/ledger/',
        });
    }
}

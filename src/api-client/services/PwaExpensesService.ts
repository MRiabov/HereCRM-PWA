/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExpenseCreate } from '../models/ExpenseCreate';
import type { ExpenseSchema } from '../models/ExpenseSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaExpensesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Expenses
     * List expenses for the current business.
     * @param search
     * @param request
     * @returns ExpenseSchema Successful Response
     * @throws ApiError
     */
    public listExpensesApiV1PwaExpensesGet(
        search?: (string | null),
        request?: null,
    ): CancelablePromise<Array<ExpenseSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/expenses/',
            query: {
                'search': search,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Expense
     * Create a new expense.
     * @param requestBody
     * @param request
     * @returns ExpenseSchema Successful Response
     * @throws ApiError
     */
    public createExpenseApiV1PwaExpensesPost(
        requestBody: ExpenseCreate,
        request?: null,
    ): CancelablePromise<ExpenseSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/expenses/',
            query: {
                'request': request,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

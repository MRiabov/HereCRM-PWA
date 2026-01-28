/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuoteCreate } from '../models/QuoteCreate';
import type { QuoteSchema } from '../models/QuoteSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaQuotesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Quotes
     * @param search
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public listQuotesApiV1PwaQuotesGet(
        search?: (string | null),
    ): CancelablePromise<Array<QuoteSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quotes/',
            query: {
                'search': search,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Quote
     * @param requestBody
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public createQuoteApiV1PwaQuotesPost(
        requestBody: QuoteCreate,
    ): CancelablePromise<QuoteSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quotes/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Quote
     * @param quoteId
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public getQuoteApiV1PwaQuotesQuoteIdGet(
        quoteId: number,
    ): CancelablePromise<QuoteSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quotes/{quote_id}',
            path: {
                'quote_id': quoteId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

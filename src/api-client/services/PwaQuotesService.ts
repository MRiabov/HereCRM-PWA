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
     * @param request
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public listQuotesApiV1PwaQuotesGet(
        search?: (string | null),
        request?: null,
    ): CancelablePromise<Array<QuoteSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quotes/',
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
     * Create Quote
     * @param requestBody
     * @param request
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public createQuoteApiV1PwaQuotesPost(
        requestBody: QuoteCreate,
        request?: null,
    ): CancelablePromise<QuoteSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quotes/',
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
    /**
     * Get Quote
     * @param quoteId
     * @param request
     * @returns QuoteSchema Successful Response
     * @throws ApiError
     */
    public getQuoteApiV1PwaQuotesQuoteIdGet(
        quoteId: number,
        request?: null,
    ): CancelablePromise<QuoteSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quotes/{quote_id}',
            path: {
                'quote_id': quoteId,
            },
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

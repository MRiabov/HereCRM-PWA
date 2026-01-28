/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GlobalSearchResponse } from '../models/GlobalSearchResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaSearchService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Global Search
     * Search across customers, jobs, and requests with natural language.
     * @param q
     * @returns GlobalSearchResponse Successful Response
     * @throws ApiError
     */
    public globalSearchApiV1PwaSearchGet(
        q: string,
    ): CancelablePromise<GlobalSearchResponse> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/search/',
            query: {
                'q': q,
            },
        });
    }
}

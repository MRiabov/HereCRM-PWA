/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RequestCreate } from '../models/RequestCreate';
import type { RequestSchema } from '../models/RequestSchema';
import type { RequestStatus } from '../models/RequestStatus';
import type { RequestUpdate } from '../models/RequestUpdate';
import type { Urgency } from '../models/Urgency';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaRequestsService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Requests
     * @param search
     * @param status
     * @param urgency
     * @param minDate
     * @param maxDate
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public listRequestsApiV1PwaRequestsGet(
        search?: (string | null),
        status?: (RequestStatus | null),
        urgency?: (Urgency | null),
        minDate?: (string | null),
        maxDate?: (string | null),
    ): CancelablePromise<Array<RequestSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/requests/',
            query: {
                'search': search,
                'status': status,
                'urgency': urgency,
                'min_date': minDate,
                'max_date': maxDate,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Request
     * @param requestBody
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public createRequestApiV1PwaRequestsPost(
        requestBody: RequestCreate,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/requests/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Request
     * @param requestId
     * @returns any Successful Response
     * @throws ApiError
     */
    public deleteRequestApiV1PwaRequestsRequestIdDelete(
        requestId: number,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Request
     * @param requestId
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public getRequestApiV1PwaRequestsRequestIdGet(
        requestId: number,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Request
     * @param requestId
     * @param requestBody
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public updateRequestApiV1PwaRequestsRequestIdPatch(
        requestId: number,
        requestBody: RequestUpdate,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

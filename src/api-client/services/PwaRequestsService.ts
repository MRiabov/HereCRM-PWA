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
     * @param request
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public listRequestsApiV1PwaRequestsGet(
        search?: (string | null),
        status?: (RequestStatus | null),
        urgency?: (Urgency | null),
        minDate?: (string | null),
        maxDate?: (string | null),
        request?: null,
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
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Request
     * @param requestBody
     * @param request
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public createRequestApiV1PwaRequestsPost(
        requestBody: RequestCreate,
        request?: null,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/requests/',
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
     * Delete Request
     * @param requestId
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public deleteRequestApiV1PwaRequestsRequestIdDelete(
        requestId: number,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Request
     * @param requestId
     * @param request
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public getRequestApiV1PwaRequestsRequestIdGet(
        requestId: number,
        request?: null,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
            query: {
                'request': request,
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
     * @param request
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public updateRequestApiV1PwaRequestsRequestIdPatch(
        requestId: number,
        requestBody: RequestUpdate,
        request?: null,
    ): CancelablePromise<RequestSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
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

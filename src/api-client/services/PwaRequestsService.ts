/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RequestCreate } from '../models/RequestCreate';
import type { RequestSchema } from '../models/RequestSchema';
import type { RequestStatus } from '../models/RequestStatus';
import type { RequestUpdate } from '../models/RequestUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaRequestsService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Requests
     * @param search
     * @param status
     * @param urgency
     * @returns RequestSchema Successful Response
     * @throws ApiError
     */
    public listRequestsApiV1PwaRequestsGet(
        search?: string,
        status?: RequestStatus,
        urgency?: string,
    ): CancelablePromise<Array<RequestSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/requests/',
            query: {
                'search': search,
                'status': status,
                'urgency': urgency,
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
    ): CancelablePromise<Record<string, any>> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/requests/{request_id}',
            path: {
                'request_id': requestId,
            },
        });
    }
}

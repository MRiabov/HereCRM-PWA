/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerCreate } from '../models/CustomerCreate';
import type { CustomerSchema } from '../models/CustomerSchema';
import type { CustomerUpdate } from '../models/CustomerUpdate';
import type { PipelineStage } from '../models/PipelineStage';
import type { PipelineStats } from '../models/PipelineStats';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaCustomersService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Customers
     * @param search
     * @param pipelineStage
     * @param page
     * @param limit
     * @param request
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public listCustomersApiV1PwaCustomersGet(
        search?: (string | null),
        pipelineStage?: (PipelineStage | null),
        page: number = 1,
        limit: number = 50,
        request?: null,
    ): CancelablePromise<Array<CustomerSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/customers/',
            query: {
                'search': search,
                'pipeline_stage': pipelineStage,
                'page': page,
                'limit': limit,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Customer
     * @param requestBody
     * @param request
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public createCustomerApiV1PwaCustomersPost(
        requestBody: CustomerCreate,
        request?: null,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/customers/',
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
     * Get Pipeline Stats
     * @param request
     * @returns PipelineStats Successful Response
     * @throws ApiError
     */
    public getPipelineStatsApiV1PwaCustomersStatsGet(
        request?: null,
    ): CancelablePromise<PipelineStats> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/customers/stats',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Customer
     * @param customerId
     * @param request
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public getCustomerApiV1PwaCustomersCustomerIdGet(
        customerId: number,
        request?: null,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/customers/{customer_id}',
            path: {
                'customer_id': customerId,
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
     * Update Customer
     * @param customerId
     * @param requestBody
     * @param request
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public updateCustomerApiV1PwaCustomersCustomerIdPatch(
        customerId: number,
        requestBody: CustomerUpdate,
        request?: null,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/customers/{customer_id}',
            path: {
                'customer_id': customerId,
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

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerCreate } from '../models/CustomerCreate';
import type { CustomerSchema } from '../models/CustomerSchema';
import type { CustomerUpdate } from '../models/CustomerUpdate';
import type { PipelineStage } from '../models/PipelineStage';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaCustomersService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Customers
     * List customers with optional search.
     * @param search
     * @param pipelineStage
     * @param page
     * @param limit
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public listCustomersApiV1PwaCustomersGet(
        search?: (string | null),
        pipelineStage?: (PipelineStage | null),
        page: number = 1,
        limit: number = 20,
    ): CancelablePromise<Array<CustomerSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/customers/',
            query: {
                'search': search,
                'pipeline_stage': pipelineStage,
                'page': page,
                'limit': limit,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Customer
     * Create a new customer.
     * @param requestBody
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public createCustomerApiV1PwaCustomersPost(
        requestBody: CustomerCreate,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/customers/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Customer
     * Get customer details by ID.
     * @param customerId
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public getCustomerApiV1PwaCustomersCustomerIdGet(
        customerId: number,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/customers/{customer_id}',
            path: {
                'customer_id': customerId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Customer
     * Update customer details.
     * @param customerId
     * @param requestBody
     * @returns CustomerSchema Successful Response
     * @throws ApiError
     */
    public updateCustomerApiV1PwaCustomersCustomerIdPatch(
        customerId: number,
        requestBody: CustomerUpdate,
    ): CancelablePromise<CustomerSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/customers/{customer_id}',
            path: {
                'customer_id': customerId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

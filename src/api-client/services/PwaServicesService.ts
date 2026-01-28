/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ServiceCreate } from '../models/ServiceCreate';
import type { ServiceSchema } from '../models/ServiceSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaServicesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Services
     * List services for the current business.
     * @returns ServiceSchema Successful Response
     * @throws ApiError
     */
    public listServicesApiV1PwaServicesGet(): CancelablePromise<Array<ServiceSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/services/',
        });
    }
    /**
     * Create Service
     * Create a new service in the catalog.
     * @param requestBody
     * @returns ServiceSchema Successful Response
     * @throws ApiError
     */
    public createServiceApiV1PwaServicesPost(
        requestBody: ServiceCreate,
    ): CancelablePromise<ServiceSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/services/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Service
     * Get service details by ID.
     * @param serviceId
     * @returns ServiceSchema Successful Response
     * @throws ApiError
     */
    public getServiceApiV1PwaServicesServiceIdGet(
        serviceId: number,
    ): CancelablePromise<ServiceSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/services/{service_id}',
            path: {
                'service_id': serviceId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

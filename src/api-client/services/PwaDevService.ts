/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaDevService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Reset Db
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public resetDbApiV1PwaDevResetDbPost(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/dev/reset-db',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Clear Backend Errors
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public clearBackendErrorsApiV1PwaDevErrorsDelete(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/dev/errors',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Backend Errors
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public getBackendErrorsApiV1PwaDevErrorsGet(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/dev/errors',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

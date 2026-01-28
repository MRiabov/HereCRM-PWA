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
     * @returns any Successful Response
     * @throws ApiError
     */
    public resetDbApiV1PwaDevResetDbPost(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/dev/reset-db',
        });
    }
}

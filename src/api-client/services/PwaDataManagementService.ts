/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataActivitySchema } from '../models/DataActivitySchema';
import type { ExportCreateRequest } from '../models/ExportCreateRequest';
import type { ExportRequestSchema } from '../models/ExportRequestSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaDataManagementService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Trigger Export
     * @param requestBody
     * @returns ExportRequestSchema Successful Response
     * @throws ApiError
     */
    public triggerExportApiV1PwaDataManagementExportPost(
        requestBody: ExportCreateRequest,
    ): CancelablePromise<ExportRequestSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/data-management/export',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Data Activity
     * @returns DataActivitySchema Successful Response
     * @throws ApiError
     */
    public getDataActivityApiV1PwaDataManagementActivityGet(): CancelablePromise<DataActivitySchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/data-management/activity',
        });
    }
}

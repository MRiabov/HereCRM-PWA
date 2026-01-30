/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataActivitySchema } from '../models/DataActivitySchema';
import type { ExportCreateRequest } from '../models/ExportCreateRequest';
import type { ExportRequestSchema } from '../models/ExportRequestSchema';
import type { ImportCreateRequest } from '../models/ImportCreateRequest';
import type { ImportJobSchema } from '../models/ImportJobSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaDataManagementService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Trigger Export
     * @param requestBody
     * @param request
     * @returns ExportRequestSchema Successful Response
     * @throws ApiError
     */
    public triggerExportApiV1PwaDataManagementExportPost(
        requestBody: ExportCreateRequest,
        request?: null,
    ): CancelablePromise<ExportRequestSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/data-management/export',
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
     * Trigger Import
     * @param requestBody
     * @param request
     * @returns ImportJobSchema Successful Response
     * @throws ApiError
     */
    public triggerImportApiV1PwaDataManagementImportPost(
        requestBody: ImportCreateRequest,
        request?: null,
    ): CancelablePromise<ImportJobSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/data-management/import',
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
     * Get Data Activity
     * @param request
     * @returns DataActivitySchema Successful Response
     * @throws ApiError
     */
    public getDataActivityApiV1PwaDataManagementActivityGet(
        request?: null,
    ): CancelablePromise<DataActivitySchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/data-management/activity',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

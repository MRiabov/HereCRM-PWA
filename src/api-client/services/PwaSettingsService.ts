/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BusinessSettingsSchema } from '../models/BusinessSettingsSchema';
import type { BusinessSettingsUpdate } from '../models/BusinessSettingsUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaSettingsService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Workflow Settings
     * @returns BusinessSettingsSchema Successful Response
     * @throws ApiError
     */
    public getWorkflowSettingsApiV1PwaSettingsWorkflowGet(): CancelablePromise<BusinessSettingsSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/settings/workflow',
        });
    }
    /**
     * Update Workflow Settings
     * @param requestBody
     * @returns BusinessSettingsSchema Successful Response
     * @throws ApiError
     */
    public updateWorkflowSettingsApiV1PwaSettingsWorkflowPatch(
        requestBody: BusinessSettingsUpdate,
    ): CancelablePromise<BusinessSettingsSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/settings/workflow',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WhatsAppTemplateCreate } from '../models/WhatsAppTemplateCreate';
import type { WhatsAppTemplateSchema } from '../models/WhatsAppTemplateSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaTemplatesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Templates
     * @returns WhatsAppTemplateSchema Successful Response
     * @throws ApiError
     */
    public listTemplatesApiV1PwaTemplatesGet(): CancelablePromise<Array<WhatsAppTemplateSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/templates/',
        });
    }
    /**
     * Create Template
     * @param requestBody
     * @returns WhatsAppTemplateSchema Successful Response
     * @throws ApiError
     */
    public createTemplateApiV1PwaTemplatesPost(
        requestBody: WhatsAppTemplateCreate,
    ): CancelablePromise<WhatsAppTemplateSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/templates/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Sync Templates
     * @returns any Successful Response
     * @throws ApiError
     */
    public syncTemplatesApiV1PwaTemplatesSyncPost(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/templates/sync',
        });
    }
}

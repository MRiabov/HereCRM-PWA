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
     * @param request
     * @returns WhatsAppTemplateSchema Successful Response
     * @throws ApiError
     */
    public listTemplatesApiV1PwaTemplatesGet(
        request?: null,
    ): CancelablePromise<Array<WhatsAppTemplateSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/templates/',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Template
     * @param requestBody
     * @param request
     * @returns WhatsAppTemplateSchema Successful Response
     * @throws ApiError
     */
    public createTemplateApiV1PwaTemplatesPost(
        requestBody: WhatsAppTemplateCreate,
        request?: null,
    ): CancelablePromise<WhatsAppTemplateSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/templates/',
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
     * Sync Templates
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public syncTemplatesApiV1PwaTemplatesSyncPost(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/templates/sync',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Template
     * @param templateId
     * @param request
     * @returns WhatsAppTemplateSchema Successful Response
     * @throws ApiError
     */
    public getTemplateApiV1PwaTemplatesTemplateIdGet(
        templateId: number,
        request?: null,
    ): CancelablePromise<WhatsAppTemplateSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/templates/{template_id}',
            path: {
                'template_id': templateId,
            },
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

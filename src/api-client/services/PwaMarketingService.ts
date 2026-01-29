/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignCreate } from '../models/CampaignCreate';
import type { CampaignSchema } from '../models/CampaignSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaMarketingService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Campaigns
     * @param request
     * @returns CampaignSchema Successful Response
     * @throws ApiError
     */
    public listCampaignsApiV1PwaMarketingGet(
        request?: null,
    ): CancelablePromise<Array<CampaignSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/marketing/',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Campaign
     * @param requestBody
     * @param request
     * @returns CampaignSchema Successful Response
     * @throws ApiError
     */
    public createCampaignApiV1PwaMarketingPost(
        requestBody: CampaignCreate,
        request?: null,
    ): CancelablePromise<CampaignSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/marketing/',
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
     * Preview Audience
     * @param query
     * @param channel
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public previewAudienceApiV1PwaMarketingPreviewPost(
        query: string = 'all',
        channel: string = 'WHATSAPP',
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/marketing/preview',
            query: {
                'query': query,
                'channel': channel,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Campaign
     * @param campaignId
     * @param request
     * @returns CampaignSchema Successful Response
     * @throws ApiError
     */
    public getCampaignApiV1PwaMarketingCampaignIdGet(
        campaignId: number,
        request?: null,
    ): CancelablePromise<CampaignSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/marketing/{campaign_id}',
            path: {
                'campaign_id': campaignId,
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
     * Execute Campaign
     * @param campaignId
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public executeCampaignApiV1PwaMarketingCampaignIdExecutePost(
        campaignId: number,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/marketing/{campaign_id}/execute',
            path: {
                'campaign_id': campaignId,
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

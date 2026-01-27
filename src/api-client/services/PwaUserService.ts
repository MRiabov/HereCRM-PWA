/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaUserService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Integrations
     * @returns any Successful Response
     * @throws ApiError
     */
    public getIntegrationsApiV1PwaUserIntegrationsGet(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/user/integrations',
        });
    }
    /**
     * Get Google Calendar Auth Url
     * @param successUrl
     * @returns any Successful Response
     * @throws ApiError
     */
    public getGoogleCalendarAuthUrlApiV1PwaUserIntegrationsGoogleCalendarAuthUrlGet(
        successUrl?: (string | null),
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/user/integrations/google-calendar/auth-url',
            query: {
                'success_url': successUrl,
            },
        });
    }
    /**
     * Disconnect Google Calendar
     * @returns any Successful Response
     * @throws ApiError
     */
    public disconnectGoogleCalendarApiV1PwaUserIntegrationsGoogleCalendarDelete(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/user/integrations/google-calendar',
        });
    }
}

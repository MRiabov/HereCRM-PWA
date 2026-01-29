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
     * Returns the status of all user integrations.
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public getIntegrationsApiV1PwaUserIntegrationsGet(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/user/integrations',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Google Calendar Auth Url
     * Generates a Google OAuth URL for the current user.
     * @param successUrl
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public getGoogleCalendarAuthUrlApiV1PwaUserIntegrationsGoogleCalendarAuthUrlGet(
        successUrl?: (string | null),
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/user/integrations/google-calendar/auth-url',
            query: {
                'success_url': successUrl,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Disconnect Google Calendar
     * Disconnects Google Calendar for the current user.
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public disconnectGoogleCalendarApiV1PwaUserIntegrationsGoogleCalendarDelete(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/user/integrations/google-calendar',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

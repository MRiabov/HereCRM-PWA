/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaAnalyticsService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Proxy Posthog
     * Proxies requests to PostHog to bypass ad-blockers and avoid console errors.
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public proxyPosthogApiV1PwaAnalyticsProxyPathPatch(
        path: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/analytics/proxy/{path}',
            path: {
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Posthog
     * Proxies requests to PostHog to bypass ad-blockers and avoid console errors.
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public proxyPosthogApiV1PwaAnalyticsProxyPathPatch1(
        path: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/analytics/proxy/{path}',
            path: {
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Posthog
     * Proxies requests to PostHog to bypass ad-blockers and avoid console errors.
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public proxyPosthogApiV1PwaAnalyticsProxyPathPatch2(
        path: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/analytics/proxy/{path}',
            path: {
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Posthog
     * Proxies requests to PostHog to bypass ad-blockers and avoid console errors.
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public proxyPosthogApiV1PwaAnalyticsProxyPathPatch3(
        path: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'DELETE',
            url: '/api/v1/pwa/analytics/proxy/{path}',
            path: {
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Posthog
     * Proxies requests to PostHog to bypass ad-blockers and avoid console errors.
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public proxyPosthogApiV1PwaAnalyticsProxyPathPatch4(
        path: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PUT',
            url: '/api/v1/pwa/analytics/proxy/{path}',
            path: {
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

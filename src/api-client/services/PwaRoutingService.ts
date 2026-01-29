/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GeocodeResponse } from '../models/GeocodeResponse';
import type { RoutingResponse } from '../models/RoutingResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaRoutingService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Geocode Address
     * @param address
     * @param city
     * @param country
     * @param request
     * @returns GeocodeResponse Successful Response
     * @throws ApiError
     */
    public geocodeAddressApiV1PwaRoutingGeocodeGet(
        address: string,
        city?: (string | null),
        country?: (string | null),
        request?: null,
    ): CancelablePromise<GeocodeResponse> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/routing/geocode',
            query: {
                'address': address,
                'city': city,
                'country': country,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Routing Preview
     * @param date
     * @param request
     * @returns RoutingResponse Successful Response
     * @throws ApiError
     */
    public getRoutingPreviewApiV1PwaRoutingGet(
        date?: (string | null),
        request?: null,
    ): CancelablePromise<RoutingResponse> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/routing/',
            query: {
                'date': date,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Apply Routing
     * @param date
     * @param notify
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public applyRoutingApiV1PwaRoutingApplyPost(
        date?: (string | null),
        notify: boolean = true,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/routing/apply',
            query: {
                'date': date,
                'notify': notify,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddressSearchResult } from '../models/AddressSearchResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaAddressesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Search Addresses
     * @param search
     * @param request
     * @returns AddressSearchResult Successful Response
     * @throws ApiError
     */
    public searchAddressesApiV1PwaAddressesGet(
        search?: (string | null),
        request?: null,
    ): CancelablePromise<Array<AddressSearchResult>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/addresses/',
            query: {
                'search': search,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

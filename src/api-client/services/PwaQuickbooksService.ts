/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaQuickbooksService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Connect Quickbooks
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public connectQuickbooksApiV1PwaQuickbooksConnectGet(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quickbooks/connect',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Quickbooks Callback
     * @param code
     * @param realmId
     * @param state
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public quickbooksCallbackApiV1PwaQuickbooksCallbackGet(
        code: string,
        realmId: string,
        state: string,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quickbooks/callback',
            query: {
                'code': code,
                'realmId': realmId,
                'state': state,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Disconnect Quickbooks
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public disconnectQuickbooksApiV1PwaQuickbooksDisconnectPost(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quickbooks/disconnect',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Trigger Sync
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public triggerSyncApiV1PwaQuickbooksSyncPost(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quickbooks/sync',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

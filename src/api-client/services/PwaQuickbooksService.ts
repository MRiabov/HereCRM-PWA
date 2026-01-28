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
     * @returns any Successful Response
     * @throws ApiError
     */
    public connectQuickbooksApiV1PwaQuickbooksConnectGet(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quickbooks/connect',
        });
    }
    /**
     * Quickbooks Callback
     * @param code
     * @param realmId
     * @param state
     * @returns any Successful Response
     * @throws ApiError
     */
    public quickbooksCallbackApiV1PwaQuickbooksCallbackGet(
        code: string,
        realmId: string,
        state: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quickbooks/callback',
            query: {
                'code': code,
                'realmId': realmId,
                'state': state,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Disconnect Quickbooks
     * @returns any Successful Response
     * @throws ApiError
     */
    public disconnectQuickbooksApiV1PwaQuickbooksDisconnectPost(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quickbooks/disconnect',
        });
    }
    /**
     * Trigger Sync
     * @returns any Successful Response
     * @throws ApiError
     */
    public triggerSyncApiV1PwaQuickbooksSyncPost(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/quickbooks/sync',
        });
    }
}

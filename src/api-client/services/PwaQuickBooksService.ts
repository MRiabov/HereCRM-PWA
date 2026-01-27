/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaQuickBooksService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Connect QuickBooks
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
     * QuickBooks Callback
     * @param code
     * @param realmId
     * @param state
     * @returns void
     * @throws ApiError
     */
    public quickbooksCallbackApiV1PwaQuickbooksCallbackGet(
        code: string,
        realmId: string,
        state: string,
    ): CancelablePromise<void> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/quickbooks/callback',
            query: {
                'code': code,
                'realmId': realmId,
                'state': state,
            },
            errors: {
                307: `Temporary Redirect`,
            },
        });
    }
    /**
     * Disconnect QuickBooks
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

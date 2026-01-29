/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaBackupService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Trigger Backup
     * Endpoint for automated backups.
     * Protected by a secret header instead of Clerk auth.
     * @param request
     * @param xCronSecret
     * @returns any Successful Response
     * @throws ApiError
     */
    public triggerBackupApiV1PwaBackupTriggerPost(
        request?: null,
        xCronSecret?: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/backup/trigger',
            headers: {
                'x-cron-secret': xCronSecret,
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

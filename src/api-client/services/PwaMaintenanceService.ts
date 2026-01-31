/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaMaintenanceService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Trigger Migration
     * Endpoint to manually trigger Alembic migrations.
     * Protected by a secret header instead of Clerk auth.
     * @param xAdminSecret
     * @returns any Successful Response
     * @throws ApiError
     */
    public triggerMigrationApiV1PwaMaintenanceMigratePost(
        xAdminSecret?: string,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/maintenance/migrate',
            headers: {
                'x-admin-secret': xAdminSecret,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

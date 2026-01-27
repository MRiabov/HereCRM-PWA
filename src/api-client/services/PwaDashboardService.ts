/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DashboardStats } from '../models/DashboardStats';
import type { RecentActivity } from '../models/RecentActivity';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaDashboardService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Dashboard Stats
     * @returns DashboardStats Successful Response
     * @throws ApiError
     */
    public getDashboardStatsApiV1PwaDashboardStatsGet(): CancelablePromise<DashboardStats> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/dashboard/stats',
        });
    }
    /**
     * Get Recent Activity
     * @returns RecentActivity Successful Response
     * @throws ApiError
     */
    public getRecentActivityApiV1PwaDashboardRecentActivityGet(): CancelablePromise<Array<RecentActivity>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/dashboard/recent-activity',
        });
    }
}

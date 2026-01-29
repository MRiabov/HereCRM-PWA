/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JobCreate } from '../models/JobCreate';
import type { JobListResponse } from '../models/JobListResponse';
import type { JobSchema } from '../models/JobSchema';
import type { JobUpdate } from '../models/JobUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaJobsService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Jobs
     * List jobs.
     * If search is provided, returns jobs matching the query.
     * If customer_id is provided, returns job history for that customer grouped by date.
     * If unscheduled is true, returns jobs without schedule or assignment.
     * Otherwise, returns daily schedule for employees (defaults to today).
     * @param dateFrom
     * @param customerId
     * @param employeeId
     * @param search
     * @param unscheduled
     * @param page
     * @param limit
     * @param request
     * @returns JobListResponse Successful Response
     * @throws ApiError
     */
    public listJobsApiV1PwaJobsGet(
        dateFrom?: (string | null),
        customerId?: (number | null),
        employeeId?: (number | null),
        search?: (string | null),
        unscheduled: boolean = false,
        page: number = 1,
        limit: number = 50,
        request?: null,
    ): CancelablePromise<Array<JobListResponse>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/jobs/',
            query: {
                'date_from': dateFrom,
                'customer_id': customerId,
                'employee_id': employeeId,
                'search': search,
                'unscheduled': unscheduled,
                'page': page,
                'limit': limit,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Job
     * @param requestBody
     * @param request
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public createJobApiV1PwaJobsPost(
        requestBody: JobCreate,
        request?: null,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/jobs/',
            query: {
                'request': request,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Job
     * @param jobId
     * @param request
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public getJobApiV1PwaJobsJobIdGet(
        jobId: number,
        request?: null,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/jobs/{job_id}',
            path: {
                'job_id': jobId,
            },
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Job
     * @param jobId
     * @param requestBody
     * @param request
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public updateJobApiV1PwaJobsJobIdPatch(
        jobId: number,
        requestBody: JobUpdate,
        request?: null,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/jobs/{job_id}',
            path: {
                'job_id': jobId,
            },
            query: {
                'request': request,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

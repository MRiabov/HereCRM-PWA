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
     * List jobs with optional filtering by date range and employee.
     * @param dateFrom
     * @param customerId
     * @param employeeId
     * @param search
     * @param dateTo
     * @returns JobListResponse Successful Response
     * @throws ApiError
     */
    public listJobsApiV1PwaJobsGet(
        dateFrom?: (string | null),
        customerId?: (number | null),
        employeeId?: (number | null),
        search?: (string | null),
        dateTo?: (string | null),
    ): CancelablePromise<Array<JobListResponse>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/jobs/',
            query: {
                'date_from': dateFrom,
                'customer_id': customerId,
                'employee_id': employeeId,
                'search': search,
                'date_to': dateTo,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Job
     * Create a new job.
     * @param requestBody
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public createJobApiV1PwaJobsPost(
        requestBody: JobCreate,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/jobs/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Job
     * Get job details by ID.
     * @param jobId
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public getJobApiV1PwaJobsJobIdGet(
        jobId: number,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/jobs/{job_id}',
            path: {
                'job_id': jobId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Job
     * Update job details.
     * @param jobId
     * @param requestBody
     * @returns JobSchema Successful Response
     * @throws ApiError
     */
    public updateJobApiV1PwaJobsJobIdPatch(
        jobId: number,
        requestBody: JobUpdate,
    ): CancelablePromise<JobSchema> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/jobs/{job_id}',
            path: {
                'job_id': jobId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

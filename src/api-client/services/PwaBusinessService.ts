/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserSchema } from '../models/UserSchema';
import type { WageConfigurationUpdate } from '../models/WageConfigurationUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaBusinessService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Employees
     * @returns UserSchema Successful Response
     * @throws ApiError
     */
    public listEmployeesApiV1PwaBusinessEmployeesGet(): CancelablePromise<Array<UserSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/business/employees',
        });
    }
    /**
     * Update Wage Config
     * @param employeeId
     * @param requestBody
     * @returns any Successful Response
     * @throws ApiError
     */
    public updateWageConfigApiV1PwaBusinessEmployeesEmployeeIdWageConfigPatch(
        employeeId: number,
        requestBody: WageConfigurationUpdate,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/business/employees/{employee_id}/wage-config',
            path: {
                'employee_id': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Business Info
     * @returns any Successful Response
     * @throws ApiError
     */
    public getBusinessInfoApiV1PwaBusinessInfoGet(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/business/info',
        });
    }
}

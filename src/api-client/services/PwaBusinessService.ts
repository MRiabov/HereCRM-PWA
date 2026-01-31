/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserRoleUpdate } from '../models/UserRoleUpdate';
import type { UserSchema } from '../models/UserSchema';
import type { WageConfigurationUpdate } from '../models/WageConfigurationUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaBusinessService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Update Employee Role
     * Updates the role for a specific employee.
     * Only owners and managers can update roles.
     * Cannot change the role of an OWNER.
     * @param employeeId
     * @param requestBody
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public updateEmployeeRoleApiV1PwaBusinessEmployeesEmployeeIdRolePatch(
        employeeId: number,
        requestBody: UserRoleUpdate,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/business/employees/{employee_id}/role',
            path: {
                'employee_id': employeeId,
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
    /**
     * List Employees
     * Returns a list of all employees in the business, including their wage configurations.
     * @param request
     * @returns UserSchema Successful Response
     * @throws ApiError
     */
    public listEmployeesApiV1PwaBusinessEmployeesGet(
        request?: null,
    ): CancelablePromise<Array<UserSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/business/employees',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Wage Config
     * Updates or creates the wage configuration for a specific employee.
     * Only owners and managers can update other employees' configs.
     * @param employeeId
     * @param requestBody
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public updateWageConfigApiV1PwaBusinessEmployeesEmployeeIdWageConfigPatch(
        employeeId: number,
        requestBody: WageConfigurationUpdate,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/business/employees/{employee_id}/wage-config',
            path: {
                'employee_id': employeeId,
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
    /**
     * Get Business Info
     * Returns general business information including seat counts.
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public getBusinessInfoApiV1PwaBusinessInfoGet(
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/business/info',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

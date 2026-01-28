/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OnboardingChoice } from '../models/OnboardingChoice';
import type { StatusResponse } from '../models/StatusResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaOnboardingService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Process Onboarding Choice
     * Handle the user's choice to either keep their auto-created business or join an existing one via invite code.
     * @param requestBody
     * @returns StatusResponse Successful Response
     * @throws ApiError
     */
    public processOnboardingChoiceApiV1PwaOnboardingChoicePost(
        requestBody: OnboardingChoice,
    ): CancelablePromise<StatusResponse> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/onboarding/choice',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
                422: `Validation Error`,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OnboardingChoice } from '../models/OnboardingChoice';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaOnboardingService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Process Onboarding Choice
     * Handle the user's choice to either keep their auto-created business
     * or join an existing one via invite code.
     * @param requestBody
     * @returns any Successful Response
     * @throws ApiError
     */
    public processOnboardingChoiceApiV1PwaOnboardingChoicePost(
        requestBody: OnboardingChoice,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/onboarding/choice/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Process Onboarding Choice
     * Handle the user's choice to either keep their auto-created business
     * or join an existing one via invite code.
     * @param requestBody
     * @returns any Successful Response
     * @throws ApiError
     */
    public processOnboardingChoiceApiV1PwaOnboardingChoicePost1(
        requestBody: OnboardingChoice,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/onboarding/choice',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

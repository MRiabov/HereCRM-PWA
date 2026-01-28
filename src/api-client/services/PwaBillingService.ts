/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CheckoutSessionRequest } from '../models/CheckoutSessionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaBillingService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Billing Prices
     * Exposes billing configuration (prices, products, addons) to the frontend.
     * @returns any Successful Response
     * @throws ApiError
     */
    public getBillingPricesApiV1PwaBillingPricesGet(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/billing/prices',
        });
    }
    /**
     * Create Checkout Session
     * Creates a Stripe checkout session for a specific upgrade.
     * @param requestBody
     * @returns any Successful Response
     * @throws ApiError
     */
    public createCheckoutSessionApiV1PwaBillingCheckoutPost(
        requestBody: CheckoutSessionRequest,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/billing/checkout',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

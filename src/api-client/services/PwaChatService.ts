/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChatExecuteRequest } from '../models/ChatExecuteRequest';
import type { ChatMessage } from '../models/ChatMessage';
import type { ChatSendRequest } from '../models/ChatSendRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaChatService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Chat History
     * Get message history for a specific customer or system (customer_id=0).
     * @param customerId
     * @returns ChatMessage Successful Response
     * @throws ApiError
     */
    public getChatHistoryApiV1PwaChatHistoryCustomerIdGet(
        customerId: number,
    ): CancelablePromise<Array<ChatMessage>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/chat/history/{customer_id}',
            path: {
                'customer_id': customerId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Send Message
     * Send a message to a customer.
     * @param requestBody
     * @returns ChatMessage Successful Response
     * @throws ApiError
     */
    public sendMessageApiV1PwaChatSendPost(
        requestBody: ChatSendRequest,
    ): CancelablePromise<ChatMessage> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/chat/send',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Execute Tool
     * Execute a proposed tool call.
     * @param requestBody
     * @returns any Successful Response
     * @throws ApiError
     */
    public executeToolApiV1PwaChatExecutePost(
        requestBody: ChatExecuteRequest,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/chat/execute',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

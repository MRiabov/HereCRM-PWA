/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChatExecuteRequest } from '../models/ChatExecuteRequest';
import type { ChatMessage } from '../models/ChatMessage';
import type { ChatMessageUpdate } from '../models/ChatMessageUpdate';
import type { ChatSendRequest } from '../models/ChatSendRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaChatService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * Get Assistant History
     * Returns AI Assistant history for the current user (where from_number/to_number is 'system').
     * @param request
     * @returns ChatMessage Successful Response
     * @throws ApiError
     */
    public getAssistantHistoryApiV1PwaChatHistoryGet(
        request?: null,
    ): CancelablePromise<Array<ChatMessage>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/chat/history',
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Chat History
     * @param customerId
     * @param request
     * @returns ChatMessage Successful Response
     * @throws ApiError
     */
    public getChatHistoryApiV1PwaChatHistoryCustomerIdGet(
        customerId: number,
        request?: null,
    ): CancelablePromise<Array<ChatMessage>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/chat/history/{customer_id}',
            path: {
                'customer_id': customerId,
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
     * Send Message
     * @param requestBody
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public sendMessageApiV1PwaChatSendPost(
        requestBody: ChatSendRequest,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/chat/send',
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
     * Execute Tool
     * @param requestBody
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public executeToolApiV1PwaChatExecutePost(
        requestBody: ChatExecuteRequest,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/chat/execute',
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
     * Update Message
     * @param messageId
     * @param requestBody
     * @param request
     * @returns any Successful Response
     * @throws ApiError
     */
    public updateMessageApiV1PwaChatMessageMessageIdPatch(
        messageId: number,
        requestBody: ChatMessageUpdate,
        request?: null,
    ): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/api/v1/pwa/chat/message/{message_id}',
            path: {
                'message_id': messageId,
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

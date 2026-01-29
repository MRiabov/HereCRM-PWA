/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoiceCreate } from '../models/InvoiceCreate';
import type { InvoiceSchema } from '../models/InvoiceSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaInvoicesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Invoices
     * @param search
     * @param request
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public listInvoicesApiV1PwaInvoicesGet(
        search?: (string | null),
        request?: null,
    ): CancelablePromise<Array<InvoiceSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/invoices/',
            query: {
                'search': search,
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Create Invoice
     * @param requestBody
     * @param request
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public createInvoiceApiV1PwaInvoicesPost(
        requestBody: InvoiceCreate,
        request?: null,
    ): CancelablePromise<InvoiceSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/invoices/',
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
     * Get Invoice
     * @param invoiceId
     * @param request
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public getInvoiceApiV1PwaInvoicesInvoiceIdGet(
        invoiceId: number,
        request?: null,
    ): CancelablePromise<InvoiceSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/invoices/{invoice_id}',
            path: {
                'invoice_id': invoiceId,
            },
            query: {
                'request': request,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

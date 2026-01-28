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
     * Create Invoice
     * @param requestBody
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public createInvoiceApiV1PwaInvoicesPost(
        requestBody: InvoiceCreate,
    ): CancelablePromise<InvoiceSchema> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/api/v1/pwa/invoices/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List Invoices
     * @param search
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public listInvoicesApiV1PwaInvoicesGet(
        search?: (string | null),
    ): CancelablePromise<Array<InvoiceSchema>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/invoices/',
            query: {
                'search': search,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Invoice
     * @param invoiceId
     * @returns InvoiceSchema Successful Response
     * @throws ApiError
     */
    public getInvoiceApiV1PwaInvoicesInvoiceIdGet(
        invoiceId: number,
    ): CancelablePromise<InvoiceSchema> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/api/v1/pwa/invoices/{invoice_id}',
            path: {
                'invoice_id': invoiceId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}

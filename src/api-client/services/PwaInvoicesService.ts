/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoiceSchema } from '../models/InvoiceSchema';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PwaInvoicesService {
    constructor(public readonly httpRequest: BaseHttpRequest) {}
    /**
     * List Invoices
     * List all invoices.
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
        });
    }
    /**
     * Get Invoice
     * Get invoice details by ID.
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

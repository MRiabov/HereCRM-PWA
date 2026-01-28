/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { FetchHttpRequest } from './core/FetchHttpRequest';
import { PwaAddressesService } from './services/PwaAddressesService';
import { PwaBillingService } from './services/PwaBillingService';
import { PwaBusinessService } from './services/PwaBusinessService';
import { PwaChatService } from './services/PwaChatService';
import { PwaCustomersService } from './services/PwaCustomersService';
import { PwaDashboardService } from './services/PwaDashboardService';
import { PwaFinanceService } from './services/PwaFinanceService';
import { PwaInvoicesService } from './services/PwaInvoicesService';
import { PwaJobsService } from './services/PwaJobsService';
import { PwaOnboardingService } from './services/PwaOnboardingService';
import { PwaQuickBooksService } from './services/PwaQuickBooksService';
import { PwaQuotesService } from './services/PwaQuotesService';
import { PwaRequestsService } from './services/PwaRequestsService';
import { PwaRoutingService } from './services/PwaRoutingService';
import { PwaSearchService } from './services/PwaSearchService';
import { PwaServicesService } from './services/PwaServicesService';
import { PwaSettingsService } from './services/PwaSettingsService';
import { PwaUserService } from './services/PwaUserService';
type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;
export class ApiClient {
    public readonly pwaAddresses: PwaAddressesService;
    public readonly pwaBilling: PwaBillingService;
    public readonly pwaBusiness: PwaBusinessService;
    public readonly pwaChat: PwaChatService;
    public readonly pwaCustomers: PwaCustomersService;
    public readonly pwaDashboard: PwaDashboardService;
    public readonly pwaFinance: PwaFinanceService;
    public readonly pwaInvoices: PwaInvoicesService;
    public readonly pwaJobs: PwaJobsService;
    public readonly pwaOnboarding: PwaOnboardingService;
    public readonly pwaQuickBooks: PwaQuickBooksService;
    public readonly pwaQuotes: PwaQuotesService;
    public readonly pwaRequests: PwaRequestsService;
    public readonly pwaRouting: PwaRoutingService;
    public readonly pwaSearch: PwaSearchService;
    public readonly pwaServices: PwaServicesService;
    public readonly pwaSettings: PwaSettingsService;
    public readonly pwaUser: PwaUserService;
    public readonly request: BaseHttpRequest;
    constructor(config?: Partial<OpenAPIConfig>, HttpRequest: HttpRequestConstructor = FetchHttpRequest) {
        this.request = new HttpRequest({
            BASE: config?.BASE ?? '',
            VERSION: config?.VERSION ?? '1.0.0',
            WITH_CREDENTIALS: config?.WITH_CREDENTIALS ?? false,
            CREDENTIALS: config?.CREDENTIALS ?? 'include',
            TOKEN: config?.TOKEN,
            USERNAME: config?.USERNAME,
            PASSWORD: config?.PASSWORD,
            HEADERS: config?.HEADERS,
            ENCODE_PATH: config?.ENCODE_PATH,
        });
        this.pwaAddresses = new PwaAddressesService(this.request);
        this.pwaBilling = new PwaBillingService(this.request);
        this.pwaBusiness = new PwaBusinessService(this.request);
        this.pwaChat = new PwaChatService(this.request);
        this.pwaCustomers = new PwaCustomersService(this.request);
        this.pwaDashboard = new PwaDashboardService(this.request);
        this.pwaFinance = new PwaFinanceService(this.request);
        this.pwaInvoices = new PwaInvoicesService(this.request);
        this.pwaJobs = new PwaJobsService(this.request);
        this.pwaOnboarding = new PwaOnboardingService(this.request);
        this.pwaQuickBooks = new PwaQuickBooksService(this.request);
        this.pwaQuotes = new PwaQuotesService(this.request);
        this.pwaRequests = new PwaRequestsService(this.request);
        this.pwaRouting = new PwaRoutingService(this.request);
        this.pwaSearch = new PwaSearchService(this.request);
        this.pwaServices = new PwaServicesService(this.request);
        this.pwaSettings = new PwaSettingsService(this.request);
        this.pwaUser = new PwaUserService(this.request);
    }
}

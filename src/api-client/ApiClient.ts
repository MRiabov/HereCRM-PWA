/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { FetchHttpRequest } from './core/FetchHttpRequest';
import { PwaAddressesService } from './services/PwaAddressesService';
import { PwaAnalyticsService } from './services/PwaAnalyticsService';
import { PwaBackupService } from './services/PwaBackupService';
import { PwaBillingService } from './services/PwaBillingService';
import { PwaBusinessService } from './services/PwaBusinessService';
import { PwaChatService } from './services/PwaChatService';
import { PwaCustomersService } from './services/PwaCustomersService';
import { PwaDataManagementService } from './services/PwaDataManagementService';
import { PwaDevService } from './services/PwaDevService';
import { PwaExpensesService } from './services/PwaExpensesService';
import { PwaInvoicesService } from './services/PwaInvoicesService';
import { PwaJobsService } from './services/PwaJobsService';
import { PwaMaintenanceService } from './services/PwaMaintenanceService';
import { PwaMarketingService } from './services/PwaMarketingService';
import { PwaOnboardingService } from './services/PwaOnboardingService';
import { PwaQuickbooksService } from './services/PwaQuickbooksService';
import { PwaQuotesService } from './services/PwaQuotesService';
import { PwaRequestsService } from './services/PwaRequestsService';
import { PwaRoutingService } from './services/PwaRoutingService';
import { PwaServicesService } from './services/PwaServicesService';
import { PwaSettingsService } from './services/PwaSettingsService';
import { PwaTemplatesService } from './services/PwaTemplatesService';
import { PwaUserService } from './services/PwaUserService';
type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;
export class ApiClient {
    public readonly pwaAddresses: PwaAddressesService;
    public readonly pwaAnalytics: PwaAnalyticsService;
    public readonly pwaBackup: PwaBackupService;
    public readonly pwaBilling: PwaBillingService;
    public readonly pwaBusiness: PwaBusinessService;
    public readonly pwaChat: PwaChatService;
    public readonly pwaCustomers: PwaCustomersService;
    public readonly pwaDataManagement: PwaDataManagementService;
    public readonly pwaDev: PwaDevService;
    public readonly pwaExpenses: PwaExpensesService;
    public readonly pwaInvoices: PwaInvoicesService;
    public readonly pwaJobs: PwaJobsService;
    public readonly pwaMaintenance: PwaMaintenanceService;
    public readonly pwaMarketing: PwaMarketingService;
    public readonly pwaOnboarding: PwaOnboardingService;
    public readonly pwaQuickbooks: PwaQuickbooksService;
    public readonly pwaQuotes: PwaQuotesService;
    public readonly pwaRequests: PwaRequestsService;
    public readonly pwaRouting: PwaRoutingService;
    public readonly pwaServices: PwaServicesService;
    public readonly pwaSettings: PwaSettingsService;
    public readonly pwaTemplates: PwaTemplatesService;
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
        this.pwaAnalytics = new PwaAnalyticsService(this.request);
        this.pwaBackup = new PwaBackupService(this.request);
        this.pwaBilling = new PwaBillingService(this.request);
        this.pwaBusiness = new PwaBusinessService(this.request);
        this.pwaChat = new PwaChatService(this.request);
        this.pwaCustomers = new PwaCustomersService(this.request);
        this.pwaDataManagement = new PwaDataManagementService(this.request);
        this.pwaDev = new PwaDevService(this.request);
        this.pwaExpenses = new PwaExpensesService(this.request);
        this.pwaInvoices = new PwaInvoicesService(this.request);
        this.pwaJobs = new PwaJobsService(this.request);
        this.pwaMaintenance = new PwaMaintenanceService(this.request);
        this.pwaMarketing = new PwaMarketingService(this.request);
        this.pwaOnboarding = new PwaOnboardingService(this.request);
        this.pwaQuickbooks = new PwaQuickbooksService(this.request);
        this.pwaQuotes = new PwaQuotesService(this.request);
        this.pwaRequests = new PwaRequestsService(this.request);
        this.pwaRouting = new PwaRoutingService(this.request);
        this.pwaServices = new PwaServicesService(this.request);
        this.pwaSettings = new PwaSettingsService(this.request);
        this.pwaTemplates = new PwaTemplatesService(this.request);
        this.pwaUser = new PwaUserService(this.request);
    }
}


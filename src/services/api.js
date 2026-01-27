const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1/pwa';

let getTokenFn = async () => null;

export const setTokenProvider = (fn) => {
  getTokenFn = fn;
};

const getHeaders = async () => {
  const headers = {
    'Content-Type': 'application/json',
  };
  const token = await getTokenFn();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = 'An error occurred';
    try {
      const errorBody = await response.json();
      errorMessage = errorBody.detail?.[0]?.msg || errorBody.detail || errorBody.message || errorMessage;
    } catch (e) {
      // Not JSON or error parsing body
      const text = await response.text().catch(() => '');
      errorMessage = text.substring(0, 100) || response.statusText || errorMessage;
    }
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export const api = {
  // Dashboard
  getDashboardStats: async () => {
    const response = await fetch(`${BASE_URL}/dashboard/stats`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  getRecentActivity: async () => {
    const response = await fetch(`${BASE_URL}/dashboard/recent-activity`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Jobs
  listJobs: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.date_from) queryParams.append('date_from', params.date_from);
    if (params.date_to) queryParams.append('date_to', params.date_to);
    if (params.employee_id) queryParams.append('employee_id', params.employee_id);
    if (params.customer_id) queryParams.append('customer_id', params.customer_id);
    if (params.search !== undefined) queryParams.append('search', params.search);
    if (params.unscheduled) queryParams.append('unscheduled', 'true');

    const response = await fetch(`${BASE_URL}/jobs/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  getJob: async (jobId) => {
    const response = await fetch(`${BASE_URL}/jobs/${jobId}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  updateJob: async (jobId, data) => {
    const response = await fetch(`${BASE_URL}/jobs/${jobId}`, {
      method: 'PATCH',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  createJob: async (data) => {
    const response = await fetch(`${BASE_URL}/jobs/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Customers
  listCustomers: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search !== undefined) queryParams.append('search', params.search);
    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);
    if (params.pipeline_stage) queryParams.append('pipeline_stage', params.pipeline_stage);

    const response = await fetch(`${BASE_URL}/customers/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  createCustomer: async (data) => {
    const response = await fetch(`${BASE_URL}/customers/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getCustomer: async (customerId) => {
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  updateCustomer: async (customerId, data) => {
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, {
      method: 'PATCH',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Chat
  getChatHistory: async (customerId = null) => {
    const url = customerId !== null ? `${BASE_URL}/chat/history/${customerId}` : `${BASE_URL}/chat/history`;
    const response = await fetch(url, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  sendMessage: async (data) => {
    const response = await fetch(`${BASE_URL}/chat/send`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  sendAssistantMessage: async (data) => {
    const response = await fetch(`${BASE_URL}/chat/send`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify({
        customer_id: 0, // Using 0 to signify System/AI chat
        message: data.message
      }),
    });
    return handleResponse(response);
  },

  executeToolCall: async (toolName, data) => {
    const response = await fetch(`${BASE_URL}/chat/execute`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify({
        tool_name: toolName,
        arguments: data
      }),
    });
    return handleResponse(response);
  },

  // Invoices
  listInvoices: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search !== undefined) queryParams.append('search', params.search);
    
    const response = await fetch(`${BASE_URL}/invoices/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Quotes
  listQuotes: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search !== undefined) queryParams.append('search', params.search);
    
    const response = await fetch(`${BASE_URL}/quotes/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  createQuote: async (data) => {
    const response = await fetch(`${BASE_URL}/quotes/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Requests
  listRequests: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search !== undefined) queryParams.append('search', params.search);
    if (params.status) queryParams.append('status', params.status);
    if (params.urgency) queryParams.append('urgency', params.urgency);

    const response = await fetch(`${BASE_URL}/requests/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  getRequest: async (requestId) => {
    const response = await fetch(`${BASE_URL}/requests/${requestId}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  updateRequest: async (requestId, data) => {
    const response = await fetch(`${BASE_URL}/requests/${requestId}`, {
      method: 'PATCH',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  createRequest: async (data) => {
    const response = await fetch(`${BASE_URL}/requests/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },


  listExpenses: async (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search !== undefined) queryParams.append('search', params.search);

    const response = await fetch(`${BASE_URL}/expenses/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  createExpense: async (data) => {
    const response = await fetch(`${BASE_URL}/expenses/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getInvoice: async (invoiceId) => {
    const response = await fetch(`${BASE_URL}/invoices/${invoiceId}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Business Settings
  getBusinessSettings: async () => {
    const response = await fetch(`${BASE_URL}/settings/workflow`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  updateBusinessSettings: async (data) => {
    const response = await fetch(`${BASE_URL}/settings/workflow`, {
      method: 'PATCH',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getBillingPrices: async () => {
    const response = await fetch(`${BASE_URL}/billing/prices`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  getBusinessInfo: async () => {
    const response = await fetch(`${BASE_URL}/business/info`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  listEmployees: async () => {
    const response = await fetch(`${BASE_URL}/business/employees`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  updateEmployeeWageConfig: async (employeeId, data) => {
    const response = await fetch(`${BASE_URL}/business/employees/${employeeId}/wage-config`, {
      method: 'PATCH',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Business Registration
  createBusiness: async (data) => {
    const response = await fetch(`${BASE_URL}/business/register`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  joinBusiness: async (data) => {
    const response = await fetch(`${BASE_URL}/business/join`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  processOnboardingChoice: async (data) => {
    const response = await fetch(`${BASE_URL}/onboarding/choice`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Billing
  createCheckoutSession: async (data) => {
    const response = await fetch(`${BASE_URL}/billing/checkout`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // User Integrations
  getIntegrationsStatus: async () => {
    const response = await fetch(`${BASE_URL}/user/integrations`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  getGoogleCalendarAuthUrl: async (successUrl = null) => {
    const queryParams = new URLSearchParams();
    if (successUrl) queryParams.append('success_url', successUrl);
    
    const response = await fetch(`${BASE_URL}/user/integrations/google-calendar/auth-url?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  disconnectGoogleCalendar: async () => {
    const response = await fetch(`${BASE_URL}/user/integrations/google-calendar`, {
      method: 'DELETE',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // QuickBooks Integration
  getQBConnectUrl: async () => {
    const response = await fetch(`${BASE_URL}/quickbooks/connect`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  disconnectQB: async () => {
    const response = await fetch(`${BASE_URL}/quickbooks/disconnect`, {
      method: 'POST',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  triggerQBSync: async () => {
    const response = await fetch(`${BASE_URL}/quickbooks/sync`, {
      method: 'POST',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Services
  listServices: async () => {
    const response = await fetch(`${BASE_URL}/services/`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  createService: async (data) => {
    const response = await fetch(`${BASE_URL}/services/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Routing
  getAutoroutePreview: async (date = null) => {
    const queryParams = new URLSearchParams();
    if (date) queryParams.append('date', date);
    
    const response = await fetch(`${BASE_URL}/routing/?${queryParams.toString()}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  applyAutoroute: async (date = null, notify = true) => {
    const queryParams = new URLSearchParams();
    if (date) queryParams.append('date', date);
    queryParams.append('notify', notify);

    const response = await fetch(`${BASE_URL}/routing/apply?${queryParams.toString()}`, {
      method: 'POST',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },
  geocode: async (params) => {
    const queryParams = new URLSearchParams();
    queryParams.append("address", params.address);
    if (params.city) queryParams.append("city", params.city);
    if (params.country) queryParams.append("country", params.country);

    const response = await fetch(`${BASE_URL}/routing/geocode?${queryParams.toString()}`, {
      method: "GET",
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Data Management
  generateExport: async (data) => {
    const response = await fetch(`${BASE_URL}/data-management/export`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getDataActivity: async () => {
    const response = await fetch(`${BASE_URL}/data-management/activity`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  // Marketing
  listCampaigns: async () => {
    const response = await fetch(`${BASE_URL}/marketing/`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  createCampaign: async (data) => {
    const response = await fetch(`${BASE_URL}/marketing/`, {
      method: 'POST',
      headers: await getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getCampaign: async (campaignId) => {
    const response = await fetch(`${BASE_URL}/marketing/${campaignId}`, {
      method: 'GET',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  executeCampaign: async (campaignId) => {
    const response = await fetch(`${BASE_URL}/marketing/${campaignId}/execute`, {
      method: 'POST',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },

  previewAudience: async (query, channel) => {
    const queryParams = new URLSearchParams();
    queryParams.append('query', query);
    queryParams.append('channel', channel);
    const response = await fetch(`${BASE_URL}/marketing/preview?${queryParams.toString()}`, {
      method: 'POST',
      headers: await getHeaders(),
    });
    return handleResponse(response);
  },
};

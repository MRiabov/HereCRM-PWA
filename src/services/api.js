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
    throw new Error(errorMessage);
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
    if (params.search) queryParams.append('search', params.search);
    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);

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
  getChatHistory: async (userId) => {
    const response = await fetch(`${BASE_URL}/chat/history/${userId}`, {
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
  listInvoices: async () => {
    const response = await fetch(`${BASE_URL}/invoices/`, {
      method: 'GET',
      headers: await getHeaders(),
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
};
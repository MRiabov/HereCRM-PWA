const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1/pwa';

const getHeaders = () => {
  return {
    'Content-Type': 'application/json',
    // Add authentication headers here if needed in the future
  };
};

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const errorMessage = errorBody.detail?.[0]?.msg || errorBody.detail || 'An error occurred';
    throw new Error(errorMessage);
  }
  return response.json();
};

export const api = {
  // Dashboard
  getDashboardStats: async () => {
    const response = await fetch(`${BASE_URL}/dashboard/stats`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  getRecentActivity: async () => {
    const response = await fetch(`${BASE_URL}/dashboard/recent-activity`, {
      method: 'GET',
      headers: getHeaders(),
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
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  getJob: async (jobId) => {
    const response = await fetch(`${BASE_URL}/jobs/${jobId}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  updateJob: async (jobId, data) => {
    const response = await fetch(`${BASE_URL}/jobs/${jobId}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  createJob: async (data) => {
    const response = await fetch(`${BASE_URL}/jobs/`, {
      method: 'POST',
      headers: getHeaders(),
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
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  createCustomer: async (data) => {
    const response = await fetch(`${BASE_URL}/customers/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getCustomer: async (customerId) => {
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Chat
  getChatHistory: async (userId) => {
    const response = await fetch(`${BASE_URL}/chat/history/${userId}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  sendMessage: async (data) => {
    const response = await fetch(`${BASE_URL}/chat/send`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  sendAssistantMessage: async (data) => {
    const response = await fetch(`${BASE_URL}/chat/send`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        customer_id: 0, // Using 0 to signify System/AI chat
        message: data.message
      }),
    });
    return handleResponse(response);
  },

  // Invoices
  listInvoices: async () => {
    const response = await fetch(`${BASE_URL}/invoices/`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  getInvoice: async (invoiceId) => {
    const response = await fetch(`${BASE_URL}/invoices/${invoiceId}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Business Settings
  getBusinessSettings: async () => {
    const response = await fetch(`${BASE_URL}/business/settings`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  updateBusinessSettings: async (data) => {
    const response = await fetch(`${BASE_URL}/business/settings`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};

export const resolveApiBaseUrl = (env = import.meta.env) =>
	(env.VITE_API_BASE_URL || env.VITE_API_URL || "/api/v1/pwa").replace(
		/\/$/,
		"",
	);

export const API_BASE_URL = resolveApiBaseUrl();

const BASE_URL = API_BASE_URL;

let getTokenFn = async () => null;

export const setTokenProvider = (fn) => {
	getTokenFn = fn;
};

const getHeaders = async (forceRefresh = false) => {
	const headers = {
		"Content-Type": "application/json",
	};
	const token = await getTokenFn({ skipCache: forceRefresh });
	if (token) {
		headers["Authorization"] = `Bearer ${token}`;
	}
	return headers;
};

const handleResponse = async (response) => {
	if (!response.ok) {
		let errorMessage = "An error occurred";
		try {
			const errorBody = await response.json();

			// Better handling for Pydantic validation errors (FastAPI 422)
			if (response.status === 422 && Array.isArray(errorBody.detail)) {
				const firstError = errorBody.detail[0];
				if (firstError.loc && firstError.msg) {
					// Extract the actual field name from loc (last element)
					const fieldName = firstError.loc[firstError.loc.length - 1];

					// Humanize field name: first_name -> First Name, description -> Description
					const humanField =
						typeof fieldName === "string"
							? fieldName
									.replace(/_/g, " ")
									.replace(/\b\w/g, (l) => l.toUpperCase())
							: `Field ${fieldName}`;

					if (
						firstError.msg.toLowerCase().includes("shorter than") ||
						firstError.msg.toLowerCase().includes("at least") ||
						firstError.type === "string_too_short" ||
						firstError.type === "value_error.any_str.min_length"
					) {
						errorMessage = `${humanField} is required`;
					} else {
						errorMessage = `${humanField}: ${firstError.msg}`;
					}
				} else {
					errorMessage = firstError.msg || errorMessage;
				}
			} else {
				errorMessage =
					errorBody.detail?.[0]?.msg ||
					errorBody.detail ||
					errorBody.message ||
					errorMessage;
			}
		} catch (e) {
			const text = await response.text().catch(() => "");
			errorMessage =
				text.substring(0, 100) || response.statusText || errorMessage;
		}
		const error = new Error(errorMessage);
		error.status = response.status;
		throw error;
	}
	return response.json();
};

const request = async (url, options = {}, retry = true) => {
	const headers = await getHeaders(false);
	const response = await fetch(url, {
		...options,
		headers: {
			...headers,
			...options.headers,
		},
	});

	if (response.status === 401 && retry) {
		// Token might be expired, try one more time with a fresh token
		const freshHeaders = await getHeaders(true);
		const retryResponse = await fetch(url, {
			...options,
			headers: {
				...freshHeaders,
				...options.headers,
			},
		});
		return handleResponse(retryResponse);
	}

	return handleResponse(response);
};

export const api = {
	// Jobs
	listJobs: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.date_from) queryParams.append("date_from", params.date_from);
		if (params.date_to) queryParams.append("date_to", params.date_to);
		if (params.employee_id)
			queryParams.append("employee_id", params.employee_id);
		if (params.customer_id)
			queryParams.append("customer_id", params.customer_id);
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		if (params.unscheduled) queryParams.append("unscheduled", "true");

		return request(`${BASE_URL}/jobs/?${queryParams.toString()}`);
	},

	getJob: async (jobId) => {
		return request(`${BASE_URL}/jobs/${jobId}`);
	},

	updateJob: async (jobId, data) => {
		return request(`${BASE_URL}/jobs/${jobId}`, {
			method: "PATCH",
			body: JSON.stringify(data),
		});
	},

	createJob: async (data) => {
		return request(`${BASE_URL}/jobs/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Customers
	listCustomers: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		if (params.page) queryParams.append("page", params.page);
		if (params.limit) queryParams.append("limit", params.limit);
		if (params.pipeline_stage)
			queryParams.append("pipeline_stage", params.pipeline_stage);

		return request(`${BASE_URL}/customers/?${queryParams.toString()}`);
	},

	createCustomer: async (data) => {
		return request(`${BASE_URL}/customers/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	getCustomer: async (customerId) => {
		return request(`${BASE_URL}/customers/${customerId}`);
	},

	updateCustomer: async (customerId, data) => {
		return request(`${BASE_URL}/customers/${customerId}`, {
			method: "PATCH",
			body: JSON.stringify(data),
		});
	},

	getPipelineStats: async () => {
		return request(`${BASE_URL}/customers/stats`);
	},

	// Chat
	getChatHistory: async (customerId = null) => {
		const url =
			customerId !== null
				? `${BASE_URL}/chat/history/${customerId}`
				: `${BASE_URL}/chat/history`;
		return request(url);
	},

	sendMessage: async (data) => {
		return request(`${BASE_URL}/chat/send`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	updateMessage: async (messageId, message) => {
		return request(`${BASE_URL}/chat/message/${messageId}`, {
			method: "PATCH",
			body: JSON.stringify({ message }),
		});
	},

	sendAssistantMessage: async (data) => {
		return request(`${BASE_URL}/chat/send`, {
			method: "POST",
			body: JSON.stringify({
				customer_id: 0, // Using 0 to signify System/AI chat
				message: data.message,
				retry_id: data.retry_id, // Optional retry ID
			}),
		});
	},

	executeToolCall: async (toolName, data) => {
		return request(`${BASE_URL}/chat/execute`, {
			method: "POST",
			body: JSON.stringify({
				tool_name: toolName,
				arguments: data,
			}),
		});
	},

	// Invoices
	listInvoices: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		return request(`${BASE_URL}/invoices/?${queryParams.toString()}`);
	},

	createInvoice: async (data) => {
		return request(`${BASE_URL}/invoices/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Quotes
	listQuotes: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		return request(`${BASE_URL}/quotes/?${queryParams.toString()}`);
	},

	createQuote: async (data) => {
		return request(`${BASE_URL}/quotes/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Requests
	listRequests: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		if (params.status) queryParams.append("status", params.status);
		if (params.urgency) queryParams.append("urgency", params.urgency);

		return request(`${BASE_URL}/requests/?${queryParams.toString()}`);
	},

	getRequest: async (requestId) => {
		return request(`${BASE_URL}/requests/${requestId}`);
	},

	updateRequest: async (requestId, data) => {
		return request(`${BASE_URL}/requests/${requestId}`, {
			method: "PATCH",
			body: JSON.stringify(data),
		});
	},

	createRequest: async (data) => {
		return request(`${BASE_URL}/requests/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	listExpenses: async (params = {}) => {
		const queryParams = new URLSearchParams();
		if (params.search !== undefined)
			queryParams.append("search", params.search);
		return request(`${BASE_URL}/expenses/?${queryParams.toString()}`);
	},

	createExpense: async (data) => {
		return request(`${BASE_URL}/expenses/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	getInvoice: async (invoiceId) => {
		return request(`${BASE_URL}/invoices/${invoiceId}`);
	},

	// Business Settings
	getBusinessSettings: async () => {
		return request(`${BASE_URL}/settings/workflow`);
	},

	updateBusinessSettings: async (data) => {
		return request(`${BASE_URL}/settings/workflow`, {
			method: "PATCH",
			body: JSON.stringify(data),
		});
	},

	getBillingPrices: async () => {
		return request(`${BASE_URL}/billing/prices`);
	},

	getBusinessInfo: async () => {
		return request(`${BASE_URL}/business/info`);
	},

	listEmployees: async () => {
		return request(`${BASE_URL}/business/employees`);
	},

	updateEmployeeWageConfig: async (employeeId, data) => {
		return request(`${BASE_URL}/business/employees/${employeeId}/wage-config`, {
			method: "PATCH",
			body: JSON.stringify(data),
		});
	},
	updateEmployeeRole: async (employeeId, role) => {
		return request(`${BASE_URL}/business/employees/${employeeId}/role`, {
			method: "PATCH",
			body: JSON.stringify({ role }),
		});
	},

	// Business Registration
	createBusiness: async (data) => {
		return request(`${BASE_URL}/business/register`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	joinBusiness: async (data) => {
		return request(`${BASE_URL}/business/join`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	processOnboardingChoice: async (data) => {
		return request(`${BASE_URL}/onboarding/choice`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Billing
	createCheckoutSession: async (data) => {
		return request(`${BASE_URL}/billing/checkout`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// User Integrations
	getIntegrationsStatus: async () => {
		return request(`${BASE_URL}/user/integrations`);
	},

	getGoogleCalendarAuthUrl: async (successUrl = null) => {
		const queryParams = new URLSearchParams();
		if (successUrl) queryParams.append("success_url", successUrl);
		return request(
			`${BASE_URL}/user/integrations/google-calendar/auth-url?${queryParams.toString()}`,
		);
	},

	disconnectGoogleCalendar: async () => {
		return request(`${BASE_URL}/user/integrations/google-calendar`, {
			method: "DELETE",
		});
	},

	// QuickBooks Integration
	getQBConnectUrl: async () => {
		return request(`${BASE_URL}/quickbooks/connect`);
	},

	disconnectQB: async () => {
		return request(`${BASE_URL}/quickbooks/disconnect`, {
			method: "POST",
		});
	},

	triggerQBSync: async () => {
		return request(`${BASE_URL}/quickbooks/sync`, {
			method: "POST",
		});
	},

	// Services
	listServices: async () => {
		return request(`${BASE_URL}/services/`);
	},

	createService: async (data) => {
		return request(`${BASE_URL}/services/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Routing
	getAutoroutePreview: async (date = null) => {
		const queryParams = new URLSearchParams();
		if (date) queryParams.append("date", date);
		return request(`${BASE_URL}/routing/?${queryParams.toString()}`);
	},

	applyAutoroute: async (date = null, notify = true) => {
		const queryParams = new URLSearchParams();
		if (date) queryParams.append("date", date);
		queryParams.append("notify", notify);
		return request(`${BASE_URL}/routing/apply?${queryParams.toString()}`, {
			method: "POST",
		});
	},

	geocode: async (params) => {
		const queryParams = new URLSearchParams();
		queryParams.append("address", params.address);
		if (params.city) queryParams.append("city", params.city);
		if (params.country) queryParams.append("country", params.country);
		return request(`${BASE_URL}/routing/geocode?${queryParams.toString()}`);
	},

	// Data Management
	generateExport: async (data) => {
		return request(`${BASE_URL}/data-management/export`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	getDataActivity: async () => {
		return request(`${BASE_URL}/data-management/activity`);
	},

	importData: async (data) => {
		return request(`${BASE_URL}/data-management/import`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	// Marketing
	listCampaigns: async () => {
		return request(`${BASE_URL}/marketing/`);
	},

	createCampaign: async (data) => {
		return request(`${BASE_URL}/marketing/`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	getCampaign: async (campaignId) => {
		return request(`${BASE_URL}/marketing/${campaignId}`);
	},

	executeCampaign: async (campaignId) => {
		return request(`${BASE_URL}/marketing/${campaignId}/execute`, {
			method: "POST",
		});
	},

	previewAudience: async (query, channel) => {
		const queryParams = new URLSearchParams();
		queryParams.append("query", query);
		queryParams.append("channel", channel);
		return request(`${BASE_URL}/marketing/preview?${queryParams.toString()}`, {
			method: "POST",
		});
	},

	// Templates
	listTemplates: async () => {
		return request(`${BASE_URL}/templates`);
	},

	createTemplate: async (data) => {
		return request(`${BASE_URL}/templates`, {
			method: "POST",
			body: JSON.stringify(data),
		});
	},

	getTemplate: async (templateId) => {
		return request(`${BASE_URL}/templates/${templateId}`);
	},

	syncTemplates: async () => {
		return request(`${BASE_URL}/templates/sync`, {
			method: "POST",
		});
	},

	// Payroll
	getPayrollStats: async () => {
		return request(`${BASE_URL}/finance/payroll`);
	},

	recordPayout: async (employeeId) => {
		return request(`${BASE_URL}/finance/payout`, {
			method: "POST",
			body: JSON.stringify({ employee_id: employeeId }),
		});
	},

	// File Upload
	uploadFile: async (file) => {
		const formData = new FormData();
		formData.append("file", file);

		// Custom request logic for FormData to avoid Content-Type: application/json
		const headers = await getHeaders(false);
		delete headers["Content-Type"]; // Let browser set multipart/form-data boundary

		const response = await fetch(`${BASE_URL}/data-management/upload`, {
			method: "POST",
			headers: headers,
			body: formData,
		});
		return handleResponse(response);
	},

	// Dev Tools
	resetDB: async () => {
		return request(`${BASE_URL}/dev/reset-db`, {
			method: "POST",
		});
	},
};

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import NewInvoiceScreen from "./NewInvoiceScreen";
import { api } from "../services/api";
import { ToastProvider } from "../context/ToastContext";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		listJobs: vi.fn(),
		getJob: vi.fn(),
		createInvoice: vi.fn(),
	},
}));

const renderWithRouter = (initialEntries = ["/invoices/new"]) => {
	return render(
		<ToastProvider>
			<MemoryRouter initialEntries={initialEntries}>
				<Routes>
					<Route path="/invoices/new" element={<NewInvoiceScreen />} />
					<Route path="/invoices" element={<div>Invoices List</div>} />
				</Routes>
			</MemoryRouter>
		</ToastProvider>,
	);
};

describe("NewInvoiceScreen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		api.listJobs.mockResolvedValue([]);
		api.getJob.mockResolvedValue({
			id: 1,
			title: "Selected Job",
			customer: { name: "Test Customer" },
			status: "Completed",
			value: 150,
		});
		api.createInvoice.mockResolvedValue({ id: 101, status: "GENERATED" });
	});

	it("renders job selection step initially", async () => {
		renderWithRouter();
		expect(screen.getByText("Select Job to Invoice")).toBeInTheDocument();
		expect(
			screen.getByPlaceholderText("Search jobs or customers..."),
		).toBeInTheDocument();
	});

	it("filters jobs based on search term", async () => {
		const mockJobs = [
			{
				group_name: "Recent",
				jobs: [
					{
						id: 1,
						title: "Fix Leak",
						customer: { name: "Bob Jones" },
						status: "Completed",
						date: "2024-01-20",
						total: 100,
					},
					{
						id: 2,
						title: "AC Service",
						customer: { name: "Alice Smith" },
						status: "Completed",
						date: "2024-01-22",
						total: 200,
					},
				],
			},
		];
		api.listJobs.mockResolvedValue(mockJobs);

		renderWithRouter();

		await waitFor(() => {
			expect(screen.getByText("Fix Leak")).toBeInTheDocument();
			expect(screen.getByText("AC Service")).toBeInTheDocument();
		});

		const input = screen.getByPlaceholderText("Search jobs or customers...");

		// Search by title
		fireEvent.change(input, { target: { value: "Leak" } });
		expect(screen.getByText("Fix Leak")).toBeInTheDocument();
		expect(screen.queryByText("AC Service")).not.toBeInTheDocument();

		// Search by customer
		fireEvent.change(input, { target: { value: "Alice" } });
		expect(screen.queryByText("Fix Leak")).not.toBeInTheDocument();
		expect(screen.getByText("AC Service")).toBeInTheDocument();
	});

	it("navigates to details step when a job is selected", async () => {
		const mockJobs = [
			{
				group_name: "Recent",
				jobs: [
					{
						id: 1,
						title: "Fix Leak",
						customer: { name: "Bob Jones", address: "123 Main St" },
						status: "Completed",
						date: "2024-01-20",
						total: 100,
						items: [{ description: "Labor", quantity: 1, unitPrice: 100 }],
					},
				],
			},
		];
		api.listJobs.mockResolvedValue(mockJobs);

		renderWithRouter();

		await waitFor(() => {
			const jobButton = screen.getByText("Fix Leak").closest("button");
			fireEvent.click(jobButton);
		});

		expect(screen.getByText("New Invoice")).toBeInTheDocument();
		expect(screen.getByText("For: Fix Leak")).toBeInTheDocument();
		expect(screen.getByText("Bob Jones")).toBeInTheDocument();
	});

	it("pre-selects job if jobId is in URL", async () => {
		// Mock listJobs to return empty or different jobs so we are forced to fetch
		api.listJobs.mockResolvedValue([]);

		renderWithRouter(["/invoices/new?jobId=1"]);

		await waitFor(() => {
			expect(api.getJob).toHaveBeenCalledWith("1");
		});

		// It should start in details step and show job details
		expect(screen.getByText("New Invoice")).toBeInTheDocument();
		expect(screen.getByText("For: Selected Job")).toBeInTheDocument();
	});

	it("submits invoice successfully", async () => {
		const mockJobs = [
			{
				group_name: "Recent",
				jobs: [
					{
						id: 1,
						title: "Fix Leak",
						customer: { name: "Bob Jones", address: "123 Main St" },
						status: "Completed",
						date: "2024-01-20",
						total: 100,
						items: [{ description: "Labor", quantity: 1, unitPrice: 100 }],
					},
				],
			},
		];
		api.listJobs.mockResolvedValue(mockJobs);

		renderWithRouter();

		await waitFor(() => {
			fireEvent.click(screen.getByText("Fix Leak").closest("button"));
		});

		const submitBtn = screen.getByText("Generate & Send Invoice");
		fireEvent.click(submitBtn);

		await waitFor(() => {
			expect(screen.getByText("Invoices List")).toBeInTheDocument();
		});
	});

	it("goes back from details to selection", async () => {
		const mockJobs = [
			{
				group_name: "Recent",
				jobs: [
					{
						id: 1,
						title: "Fix Leak",
						customer: { name: "Bob" },
						status: "Completed",
					},
				],
			},
		];
		api.listJobs.mockResolvedValue(mockJobs);

		renderWithRouter();

		await waitFor(() => {
			fireEvent.click(screen.getByText("Fix Leak").closest("button"));
		});

		expect(screen.getByText("New Invoice")).toBeInTheDocument();

		const backBtn = screen.getByText("arrow_back").closest("button");
		fireEvent.click(backBtn);

		expect(screen.getByText("Select Job to Invoice")).toBeInTheDocument();
	});
});

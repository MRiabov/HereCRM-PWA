import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PipelineScreen from "./PipelineScreen";
import { api } from "../services/api";
import { SettingsProvider } from "../context/SettingsContext";
import { ToastProvider } from "../context/ToastContext";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		listCustomers: vi.fn(),
		getPipelineStats: vi.fn(),
		updateCustomer: vi.fn(),
	},
	setTokenProvider: vi.fn(),
}));

const mockUseUser = vi.fn();
const mockUseAuth = vi.fn();
vi.mock("@clerk/clerk-react", () => ({
	useUser: () => mockUseUser(),
	useAuth: () => mockUseAuth(),
}));

const renderWithProviders = (ui) => {
	return render(
		<MemoryRouter>
			<ToastProvider>
				<SettingsProvider>{ui}</SettingsProvider>
			</ToastProvider>
		</MemoryRouter>,
	);
};

describe("PipelineScreen", () => {
	const mockCustomers = [
		{
			id: 1,
			name: "Alice Smith",
			phone: "1234567890",
			pipeline_stage: "CONTACTED",
			job_count: 2,
			total_value: 1000,
		},
		{
			id: 2,
			name: "Bob Jones",
			phone: "9876543210",
			pipeline_stage: "NOT_CONTACTED",
			job_count: 0,
			total_value: 0,
		},
	];

	const mockStats = {
		pipeline_breakdown: {
			NOT_CONTACTED: { count: 10, value: 5000 },
			CONTACTED: { count: 5, value: 2500 },
		},
	};

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseUser.mockReturnValue({
			user: { publicMetadata: { role: "owner" } },
		});
		mockUseAuth.mockReturnValue({
			getToken: vi.fn().mockResolvedValue("token"),
			isSignedIn: true,
			isLoaded: true,
		});
		api.listCustomers.mockResolvedValue(mockCustomers);
		api.getPipelineStats.mockResolvedValue(mockStats);
	});

	it("renders loading state initially", () => {
		renderWithProviders(<PipelineScreen />);
		expect(screen.getByTestId("pipeline-funnel-skeleton")).toBeInTheDocument();
		expect(screen.getAllByTestId("customer-card-skeleton")).toHaveLength(3);
	});

	it("renders customer list and stats after loading", async () => {
		renderWithProviders(<PipelineScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
			expect(screen.getByText("Bob Jones")).toBeInTheDocument();
		});

		// Funnel stages
		expect(screen.getAllByText("Lead")[0]).toBeInTheDocument();
		expect(screen.getAllByText("Not Contacted")[0]).toBeInTheDocument();
	});

	it("filters customers when a stage is clicked", async () => {
		renderWithProviders(<PipelineScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});

		// Click the Lead stage in funnel
		const leadStage = screen.getAllByText("Lead")[0];
		fireEvent.click(leadStage);

		await waitFor(() => {
			expect(api.listCustomers).toHaveBeenCalledWith(
				expect.objectContaining({
					pipeline_stage: "CONTACTED",
				}),
			);
		});
	});

	it("updates customer status when select changes", async () => {
		renderWithProviders(<PipelineScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});

		const selects = screen.getAllByRole("combobox");
		fireEvent.change(selects[0], { target: { value: "CONVERTED_ONCE" } });

		await waitFor(() => {
			expect(api.updateCustomer).toHaveBeenCalledWith(1, {
				pipeline_stage: "CONVERTED_ONCE",
			});
		});
	});

	it("shows empty state when no customers found", async () => {
		api.listCustomers.mockResolvedValue([]);
		renderWithProviders(<PipelineScreen />);

		await waitFor(() => {
			expect(screen.getByText("No customers found")).toBeInTheDocument();
			expect(
				screen.getByText("There are no customers in this pipeline stage."),
			).toBeInTheDocument();
		});
	});
});

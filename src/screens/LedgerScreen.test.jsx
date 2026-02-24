import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import LedgerScreen from "./LedgerScreen";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		listExpenses: vi.fn(),
		listEmployees: vi.fn(),
		getPayrollStats: vi.fn(),
		recordPayout: vi.fn(),
	},
	setTokenProvider: vi.fn(),
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

const mockUseUser = vi.fn();
const mockUseAuth = vi.fn();
vi.mock("@clerk/clerk-react", () => ({
	useUser: () => mockUseUser(),
	useAuth: () => mockUseAuth(),
}));

const renderWithRouter = (ui) => {
	return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe("LedgerScreen", () => {
	const mockExpenses = [
		{
			id: 1,
			amount: 50.0,
			category: "Fuel",
			description: "Gas for truck",
			created_at: new Date().toISOString(),
		},
		{
			id: 2,
			amount: 150.0,
			category: "Materials",
			description: "Copper pipes",
			created_at: new Date().toISOString(),
		},
	];

	const mockEmployees = [{ id: 1, name: "Alice Smith", role: "technician" }];

	const mockPayrollStats = [
		{
			employee_id: 1,
			outstanding_balance: 1250.0,
			hours_worked: 38.5,
			hourly_rate: 25.0,
			commission_earned: 287.5,
			commission_rate: 0.05,
		},
	];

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
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			employees: mockEmployees,
		});
		api.listExpenses.mockResolvedValue(mockExpenses);
		api.listEmployees.mockResolvedValue(mockEmployees);
		api.getPayrollStats.mockResolvedValue(mockPayrollStats);
		api.recordPayout.mockResolvedValue({ success: true });
	});

	it("renders loading state initially", () => {
		renderWithRouter(<LedgerScreen />);
		// Assuming LoadingState renders something identifiable if loading
	});

	it("renders payroll tab by default when employees exist", async () => {
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});
		expect(screen.getByText("Total Payroll")).toBeInTheDocument();
	});

	it("switches to expenses tab when clicked", async () => {
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});

		const expensesTab = screen.getByText("Expenses");
		fireEvent.click(expensesTab);

		expect(screen.getByText("Gas for truck")).toBeInTheDocument();
		expect(screen.getByText("Copper pipes")).toBeInTheDocument();
		expect(screen.getByText("Total Expenses")).toBeInTheDocument();
	});

	it("defaults to expenses tab when no employees found", async () => {
		useSettings.mockReturnValue({ isSingleUserBusiness: true, employees: [] });
		api.listEmployees.mockResolvedValue([]);
		api.listExpenses.mockResolvedValue([]);
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText(/No expenses logged yet/i)).toBeInTheDocument();
		});
		expect(screen.queryByText("Payroll")).not.toBeInTheDocument();
	});

	it("opens QuickBooks settings from the menu", async () => {
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("more_horiz")).toBeInTheDocument();
		});

		const moreBtn = screen.getByText("more_horiz");
		fireEvent.click(moreBtn);

		expect(screen.getByText("QuickBooks Settings")).toBeInTheDocument();
	});

	it("triggers mark as paid for an employee", async () => {
		const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
		const confirmMock = vi.spyOn(window, "confirm").mockReturnValue(true);
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});

		const markAsPaidBtn = screen.getByText("Mark as Paid");
		fireEvent.click(markAsPaidBtn);

		expect(confirmMock).toHaveBeenCalled();
		await waitFor(() => {
			expect(api.recordPayout).toHaveBeenCalledWith(1);
		});

		expect(alertMock).toHaveBeenCalledWith(
			"Marked payroll as paid for Alice Smith",
		);
		alertMock.mockRestore();
		confirmMock.mockRestore();
	});
});

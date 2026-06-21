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
			outstanding_balance: 100.0,
			hours_worked: 10,
			commission_earned: 50.0,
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
		api.recordPayout.mockResolvedValue({});
	});

	it("renders loading state initially", () => {
		renderWithRouter(<LedgerScreen />);
		expect(screen.getByText("Loading financial data...")).toBeInTheDocument();
	});

	it("renders payroll tab by default when employees exist", async () => {
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});
		expect(screen.getByText("Total Payroll")).toBeInTheDocument();
		// We expect multiple $100.00 (summary and card)
		expect(screen.getAllByText("$100.00").length).toBeGreaterThan(0);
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
		api.getPayrollStats.mockResolvedValue([]);
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText(/No expenses logged yet/i)).toBeInTheDocument();
		});
		expect(screen.queryByText("Payroll")).not.toBeInTheDocument();
	});

	it("triggers mark as paid for an employee", async () => {
		const confirmMock = vi.spyOn(window, "confirm").mockImplementation(() => true);
		renderWithRouter(<LedgerScreen />);

		await waitFor(() => {
			expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		});

		const markAsPaidBtn = screen.getByText("Mark as Paid");
		fireEvent.click(markAsPaidBtn);

		expect(confirmMock).toHaveBeenCalled();
		expect(api.recordPayout).toHaveBeenCalledWith(1, 100.0);
		confirmMock.mockRestore();
	});
});

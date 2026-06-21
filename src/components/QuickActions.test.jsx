import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import QuickActions from "./QuickActions";
import { useSettings } from "../context/SettingsContext";
import { useUser } from "@clerk/clerk-react";

vi.mock("@clerk/clerk-react", () => ({
	useUser: vi.fn(),
	useAuth: vi.fn(),
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

const renderWithRouter = (ui) => {
	return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe("QuickActions", () => {
	const mockSettings = {
		workflow_invoicing: "manual",
		workflow_quoting: "manual",
	};

	beforeEach(() => {
		vi.clearAllMocks();
		useUser.mockReturnValue({
			user: {
				publicMetadata: { role: "OWNER" },
			},
		});
		useSettings.mockReturnValue({
			settings: mockSettings,
		});
	});

	it("renders nothing visible when closed", () => {
		renderWithRouter(<QuickActions isOpen={false} onClose={() => {}} />);
		const menu = screen.getByTestId("quick-actions-menu");
		expect(menu).toHaveClass("opacity-0");
		expect(menu).toHaveClass("pointer-events-none");
	});

	it("renders menu items when open", () => {
		renderWithRouter(<QuickActions isOpen={true} onClose={() => {}} />);
		const menu = screen.getByTestId("quick-actions-menu");
		expect(menu).toHaveClass("opacity-100");
		expect(menu).toHaveClass("pointer-events-auto");

		expect(screen.getByText("Invoice")).toBeInTheDocument();
		expect(screen.getByText("Quote")).toBeInTheDocument();
		expect(screen.getByText("Job")).toBeInTheDocument();
		expect(screen.getByText("Client")).toBeInTheDocument();
		expect(screen.getByText("Expense")).toBeInTheDocument();
	});

	it("restricts Invoice and Quote for employees", () => {
		useUser.mockReturnValue({
			user: {
				publicMetadata: { role: "EMPLOYEE" },
			},
		});

		renderWithRouter(<QuickActions isOpen={true} onClose={() => {}} />);

		expect(screen.queryByText("Invoice")).not.toBeInTheDocument();
		expect(screen.queryByText("Quote")).not.toBeInTheDocument();
		expect(screen.getByText("Job")).toBeInTheDocument();
		expect(screen.getByText("Client")).toBeInTheDocument();
		expect(screen.getByText("Expense")).toBeInTheDocument();
	});

	it("hides Invoices when workflow is set to never", () => {
		useSettings.mockReturnValue({
			settings: { ...mockSettings, workflow_invoicing: "never" },
		});

		renderWithRouter(<QuickActions isOpen={true} onClose={() => {}} />);

		expect(screen.queryByText("Invoice")).not.toBeInTheDocument();
		expect(screen.getByText("Quote")).toBeInTheDocument();
	});

	it("calls onClose when backdrop is clicked", () => {
		const onClose = vi.fn();
		renderWithRouter(<QuickActions isOpen={true} onClose={onClose} />);

		const backdrop = screen.getByTestId("backdrop");
		fireEvent.click(backdrop);
		expect(onClose).toHaveBeenCalled();
	});
});

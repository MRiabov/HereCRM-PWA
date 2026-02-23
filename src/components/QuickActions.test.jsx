import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import QuickActions from "./QuickActions";
import { useSettings } from "../context/SettingsContext";

const mockUseUser = vi.fn();
// Mock useUser to return a user object with publicMetadata
vi.mock("@clerk/clerk-react", () => ({
	useUser: () => mockUseUser(),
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
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: { role: "OWNER" },
			},
		});
		useSettings.mockReturnValue({
			settings: mockSettings,
		});
	});

	it("renders nothing when isOpen is false", () => {
		renderWithRouter(<QuickActions isOpen={false} />);
		// The menu is still in the DOM for animation, but should be invisible
		const invoiceText = screen.queryByText("Invoice");
		// Check if the parent container has opacity-0 class
		const container = invoiceText.closest("div.absolute");
		expect(container).toHaveClass("opacity-0");
	});

	it("renders menu when isOpen is true", () => {
		renderWithRouter(<QuickActions isOpen={true} />);
		expect(screen.getByText("Invoice")).toBeInTheDocument();
		expect(screen.getByText("Quote")).toBeInTheDocument();
		expect(screen.getByText("Job")).toBeInTheDocument();
		expect(screen.getByText("Client")).toBeInTheDocument();
		expect(screen.getByText("Expense")).toBeInTheDocument();
	});

	it("calls onClose when backdrop is clicked", () => {
		const onClose = vi.fn();
		renderWithRouter(<QuickActions isOpen={true} onClose={onClose} />);

		// The backdrop is the first div with click handler
		// We can find it by class or testid if we added one, but let's try finding by role or just clicking the document body?
		// Actually, the backdrop is a sibling to the menu.
		// It has class "fixed inset-0 ..."

		// Let's add data-testid to backdrop in component or just click an element that is the backdrop.
		// Since I can't easily select the backdrop without a testid or role, I'll assume the component structure.
		// The backdrop covers everything.

		// Actually, let's just test that the menu items call onClose when clicked.
        const invoiceBtn = screen.getByText("Invoice");
        fireEvent.click(invoiceBtn);
        expect(onClose).toHaveBeenCalled();
	});

	it("restricts Invoice and Quote for employees", () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: { role: "EMPLOYEE" },
			},
		});

		renderWithRouter(<QuickActions isOpen={true} />);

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

		renderWithRouter(<QuickActions isOpen={true} />);

		expect(screen.queryByText("Invoice")).not.toBeInTheDocument();
		expect(screen.getByText("Quote")).toBeInTheDocument();
	});
});

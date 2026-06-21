import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import BottomNavigation from "./BottomNavigation";
import { useUser } from "@clerk/clerk-react";
import { useSettings } from "../context/SettingsContext";

vi.mock("@clerk/clerk-react", () => ({
	useUser: vi.fn(),
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

// Mock QuickActions to avoid testing its internal logic here
vi.mock("./QuickActions", () => ({
	default: ({ isOpen }) => (
		<div data-testid="quick-actions-menu">{isOpen ? "Menu Open" : "Menu Closed"}</div>
	),
}));

const renderWithRouter = (initialEntries = ["/"]) => {
	return render(
		<MemoryRouter initialEntries={initialEntries}>
			<BottomNavigation />
		</MemoryRouter>,
	);
};

describe("BottomNavigation", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		useSettings.mockReturnValue({ isSingleUserBusiness: false });
		useUser.mockReturnValue({ user: {} });
	});

	it("renders basic nav items for an employee", () => {
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			isAtLeastManager: false,
		});

		renderWithRouter(["/schedule"]);

		expect(screen.getByText("Schedule")).toBeInTheDocument();
		expect(screen.getByText("Map")).toBeInTheDocument();
		expect(screen.getByText("Chat")).toBeInTheDocument();
		expect(screen.queryByText("Pipeline")).not.toBeInTheDocument();
		expect(screen.getByText("add")).toBeInTheDocument(); // Quick Actions button
	});

	it("renders all nav items for an owner", () => {
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			isAtLeastManager: true,
		});

		renderWithRouter(["/schedule"]);

		expect(screen.getByText("Schedule")).toBeInTheDocument();
		expect(screen.getByText("Pipeline")).toBeInTheDocument();
		expect(screen.getByText("Dispatch")).toBeInTheDocument();
		expect(screen.getByText("Chat")).toBeInTheDocument();
		expect(screen.getByText("add")).toBeInTheDocument();
	});

	it("toggles Quick Actions menu when button is clicked", () => {
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			isAtLeastManager: true,
		});

		renderWithRouter(["/schedule"]);

		const toggleBtn = screen.getByText("add");
		expect(screen.getByTestId("quick-actions-menu")).toHaveTextContent("Menu Closed");

		fireEvent.click(toggleBtn);
		expect(screen.getByTestId("quick-actions-menu")).toHaveTextContent("Menu Open");

		fireEvent.click(toggleBtn);
		expect(screen.getByTestId("quick-actions-menu")).toHaveTextContent("Menu Closed");
	});
});

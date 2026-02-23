import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import BottomNavigation from "./BottomNavigation";
import { useUser } from "@clerk/clerk-react";
import { useSettings } from "../context/SettingsContext";

vi.mock("@clerk/clerk-react", () => ({
	useUser: vi.fn(),
	useAuth: vi.fn(),
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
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
		useUser.mockReturnValue({
			user: { publicMetadata: { role: "EMPLOYEE" } },
		});
		useSettings.mockReturnValue({ isSingleUserBusiness: false, isAtLeastManager: false });
	});

	it("renders basic nav items for an employee", () => {
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			isAtLeastManager: false,
		});

		renderWithRouter(["/schedule"]);

		expect(screen.getByText("Schedule")).toBeInTheDocument();
		expect(screen.getByText("Map")).toBeInTheDocument();
		expect(screen.getByText("Clients")).toBeInTheDocument();
		expect(screen.getByText("Chat")).toBeInTheDocument();
		expect(screen.queryByText("Pipeline")).not.toBeInTheDocument();
	});

	it("renders all nav items for an owner", () => {
		useUser.mockReturnValue({
			user: { publicMetadata: { role: "OWNER" } },
		});
		useSettings.mockReturnValue({
			isSingleUserBusiness: false,
			isAtLeastManager: true,
		});

		renderWithRouter(["/schedule"]);

		expect(screen.getByText("Schedule")).toBeInTheDocument();
		expect(screen.getByText("Pipeline")).toBeInTheDocument();
		expect(screen.getByText("Chat")).toBeInTheDocument();
		expect(screen.getByText("Dispatch")).toBeInTheDocument();
		expect(screen.queryByText("Search")).not.toBeInTheDocument();
	});

	it("renders QuickActions button", () => {
		renderWithRouter(["/schedule"]);
		expect(screen.getByText("add")).toBeInTheDocument();
	});
});

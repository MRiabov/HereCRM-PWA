import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import UpdateSettingsCard from "./UpdateSettingsCard";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock the API module
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
	},
}));

describe("ManageServiceCard", () => {
	const mockData = {
		name: "Test Service",
		description: "A test service",
		price: 100,
		duration: 60,
	};
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		mockOnExecute.mockClear();
	});

	it("renders correctly with initial data", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>
		);

		expect(screen.getByText("Add New Service")).toBeInTheDocument();
		expect(screen.getByText("Test Service")).toBeInTheDocument();
		expect(screen.getByText("A test service")).toBeInTheDocument();
		expect(screen.getByText("100")).toBeInTheDocument();
		expect(screen.getByText("60")).toBeInTheDocument();
	});

	it("updates fields and executes", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>
		);

		// Click to edit name (EditableField renders as text initially)
		fireEvent.click(screen.getByText("Test Service"));
		const nameInput = screen.getByDisplayValue("Test Service");
		fireEvent.change(nameInput, { target: { value: "Updated Service" } });
		fireEvent.blur(nameInput);

		// Click execute
		fireEvent.click(screen.getByRole("button", { name: /Create Service/i }));

		expect(mockOnExecute).toHaveBeenCalledWith("AddServiceTool", expect.objectContaining({
			name: "Updated Service",
			price: 100,
		}));
	});

	it("handles DeleteServiceTool correctly", () => {
		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>
		);

		// "Delete Service" appears in title and button, so getAllByText or specific query
		expect(screen.getAllByText("Delete Service").length).toBeGreaterThan(0);
		expect(screen.getByText(/Are you sure you want to delete/i)).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: /Delete Service/i }));
		expect(mockOnExecute).toHaveBeenCalledWith("DeleteServiceTool", expect.objectContaining({
			name: "Test Service",
		}));
	});
});

describe("UpdateSettingsCard", () => {
	const mockSettings = {
		marketing_enabled: true,
		default_currency: "USD",
	};
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		mockOnExecute.mockClear();
	});

	it("renders settings correctly", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{ settings: mockSettings }}
				onExecute={mockOnExecute}
			/>
		);

		expect(screen.getByText("Settings Update")).toBeInTheDocument();
		expect(screen.getByText("Marketing enabled")).toBeInTheDocument(); // Case sensitive match
		expect(screen.getByText("Enabled")).toBeInTheDocument(); // boolean true
		expect(screen.getByText("Default currency")).toBeInTheDocument();
		expect(screen.getByText("USD")).toBeInTheDocument();
	});

	it("executes update on button click", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{ settings: mockSettings }}
				onExecute={mockOnExecute}
			/>
		);

		fireEvent.click(screen.getByRole("button", { name: /Confirm Update/i }));
		expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", { settings: mockSettings });
	});
});

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		mockOnExecute.mockClear();
		api.getQBConnectUrl.mockReset();
	});

	it("renders status correctly", () => {
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ status: "connected", last_sync: "2023-01-01T12:00:00Z" }}
				onExecute={mockOnExecute}
			/>
		);

		expect(screen.getByText("QuickBooks Sync Status")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
		// Date might vary by timezone, so just check if it renders something
		expect(screen.getByText(/2023/)).toBeInTheDocument();
	});

	it("calls getQBConnectUrl on Connect", async () => {
		// Mock window.location
		const originalLocation = window.location;
		delete window.location;
		window.location = { href: "" };

		api.getQBConnectUrl.mockResolvedValue({ url: "http://example.com/auth" });

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>
		);

		fireEvent.click(screen.getByRole("button", { name: /Connect to QuickBooks/i }));

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe("http://example.com/auth");
		});

		// Restore window.location
		window.location = originalLocation;
	});
});

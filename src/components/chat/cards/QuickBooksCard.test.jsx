import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach, afterAll } from "vitest";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";
import { useSettings } from "../../../context/SettingsContext";

// Mock API and SettingsContext
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
		disconnectQB: vi.fn(),
	},
}));

vi.mock("../../../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

// Mock window.location
const originalLocation = window.location;
// Define the mock location object
const mockLocation = { href: "" };

// Use Object.defineProperty to overwrite window.location
Object.defineProperty(window, "location", {
	value: mockLocation,
	writable: true, // Allow modification
});

describe("QuickBooksCard", () => {
	const mockFetchSettings = vi.fn();
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		useSettings.mockReturnValue({
			settings: {
				quickbooks_connected: false,
				quickbooks_last_sync: null,
			},
			fetchSettings: mockFetchSettings,
		});
		mockFetchSettings.mockClear();
		mockOnExecute.mockClear();
		api.getQBConnectUrl.mockClear();
		api.disconnectQB.mockClear();
		mockLocation.href = ""; // Reset href
	});

	afterAll(() => {
		// Restore original location
		Object.defineProperty(window, "location", {
			value: originalLocation,
			writable: true,
		});
	});

	it("renders correctly for ConnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("QuickBooks")).toBeInTheDocument();
		expect(
			screen.getByText("Click below to connect your QuickBooks Online account."),
		).toBeInTheDocument();
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
	});

	it("redirects on connect", async () => {
		api.getQBConnectUrl.mockResolvedValue({ url: "http://example.com/qb" });

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Connect QuickBooks"));

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe("http://example.com/qb");
			// onExecute might not be called immediately because of redirect, but in our code it is called
			expect(mockOnExecute).toHaveBeenCalled();
		});
	});

	it("renders correctly for DisconnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(
			screen.getByText("Are you sure you want to disconnect QuickBooks?"),
		).toBeInTheDocument();
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
	});

	it("calls disconnectQB on disconnect", async () => {
		api.disconnectQB.mockResolvedValue({});

		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Disconnect QuickBooks"));

		await waitFor(() => {
			expect(api.disconnectQB).toHaveBeenCalled();
			expect(mockFetchSettings).toHaveBeenCalled();
			expect(mockOnExecute).toHaveBeenCalled();
			expect(
				screen.getByText("QuickBooks disconnected successfully."),
			).toBeInTheDocument();
		});
	});

	it("renders correctly for GetSyncStatusTool", () => {
		useSettings.mockReturnValue({
			settings: {
				quickbooks_connected: true,
				quickbooks_last_sync: "2023-10-27T10:00:00Z",
			},
			fetchSettings: mockFetchSettings,
		});

		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Status:")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
		expect(screen.getByText("Last Synced:")).toBeInTheDocument();
	});
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock API
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
		disconnectQB: vi.fn(),
		getBusinessSettings: vi.fn(),
		triggerQBSync: vi.fn(),
	},
}));

describe("QuickBooksCard", () => {
	const onExecute = vi.fn();
	const originalLocation = window.location;

	beforeEach(() => {
		onExecute.mockClear();
		vi.clearAllMocks();
		delete window.location;
		window.location = { href: "" };
	});

	afterEach(() => {
		window.location = originalLocation;
	});

	it("renders ConnectQuickBooksTool correctly", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
	});

	it("handles ConnectQuickBooksTool execution", async () => {
		api.getQBConnectUrl.mockResolvedValue({ url: "http://example.com/auth" });
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Connect QuickBooks"));

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe("http://example.com/auth");
		});
	});

	it("renders DisconnectQuickBooksTool correctly", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);
		expect(screen.getByText("Disconnect")).toBeInTheDocument();
	});

	it("handles DisconnectQuickBooksTool execution", async () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Disconnect"));

		await waitFor(() => {
			expect(onExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", {
				action: "disconnect",
			});
		});
	});

	it("renders GetSyncStatusTool correctly", () => {
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);
		expect(screen.getByText("Check Sync Status")).toBeInTheDocument();
	});

	it("handles GetSyncStatusTool check status", async () => {
		api.getBusinessSettings.mockResolvedValue({
			quickbooks_connected: true,
			quickbooks_last_sync: "2023-10-27T10:00:00Z",
		});

		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Check Sync Status"));

		await waitFor(() => {
			expect(api.getBusinessSettings).toHaveBeenCalled();
			expect(screen.getByText("Connected")).toBeInTheDocument();
			// expect(screen.getByText(/10\/27\/2023/)).toBeInTheDocument(); // Depends on locale
		});
	});

	it("handles Sync Now button click", async () => {
		api.getBusinessSettings.mockResolvedValue({
			quickbooks_connected: true,
			quickbooks_last_sync: "2023-10-27T10:00:00Z",
		});
		api.triggerQBSync.mockResolvedValue({});

		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ connected: true, last_sync: "2023-10-26T10:00:00Z" }}
				onExecute={onExecute}
				isExecuted={true} // Simulate already executed to show status
			/>,
		);

		// Wait for initial render
		await waitFor(() => {
			expect(screen.getByText("Sync Now")).toBeInTheDocument();
		});

		fireEvent.click(screen.getByText("Sync Now"));

		await waitFor(() => {
			expect(api.triggerQBSync).toHaveBeenCalled();
			expect(api.getBusinessSettings).toHaveBeenCalled(); // Should refresh status
		});
	});
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
	},
}));

describe("QuickBooksCard", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders connect button correctly", () => {
		render(<QuickBooksCard tool="ConnectQuickBooksTool" data={{}} onExecute={vi.fn()} />);
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Connect")).toBeInTheDocument();
	});

	it("handles connect action", async () => {
		api.getQBConnectUrl.mockResolvedValue({ url: "https://mock-oauth.com" });

		// Mock window.location.href
		const originalLocation = window.location;
		delete window.location;
		window.location = { href: "" };

		render(<QuickBooksCard tool="ConnectQuickBooksTool" data={{}} onExecute={vi.fn()} />);

		fireEvent.click(screen.getByText("Connect"));

		// Wait for the mock to resolve and update window.location.href
		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe("https://mock-oauth.com");
		});

		// Restore original window.location
		window.location = originalLocation;
	});

	it("renders disconnect button correctly", () => {
		render(<QuickBooksCard tool="DisconnectQuickBooksTool" data={{}} onExecute={vi.fn()} />);
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Disconnect")).toBeInTheDocument();
	});

	it("calls onExecute for disconnect", () => {
		const onExecute = vi.fn();
		render(<QuickBooksCard tool="DisconnectQuickBooksTool" data={{}} onExecute={onExecute} />);

		fireEvent.click(screen.getByText("Disconnect"));
		expect(onExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", {});
	});

	it("renders sync status button correctly", () => {
		render(<QuickBooksCard tool="GetSyncStatusTool" data={{}} onExecute={vi.fn()} />);
		expect(screen.getByText("Sync Status")).toBeInTheDocument();
		expect(screen.getByText("Check Status")).toBeInTheDocument();
	});

	it("calls onExecute for sync status", () => {
		const onExecute = vi.fn();
		render(<QuickBooksCard tool="GetSyncStatusTool" data={{}} onExecute={onExecute} />);

		fireEvent.click(screen.getByText("Check Status"));
		expect(onExecute).toHaveBeenCalledWith("GetSyncStatusTool", {});
	});
});

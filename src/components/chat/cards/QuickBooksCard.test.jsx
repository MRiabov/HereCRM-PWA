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
	const originalLocation = window.location;

	beforeEach(() => {
		delete window.location;
		window.location = { href: "" };
		vi.clearAllMocks();
	});

	afterAll(() => {
		window.location = originalLocation;
	});

	it("renders tool name correctly for GetSyncStatusTool", () => {
		render(
			<QuickBooksCard tool="GetSyncStatusTool" data={{}} onExecute={vi.fn()} />
		);
		expect(screen.getByText(/Sync Status/i)).toBeInTheDocument();
	});

	it("calls onExecute for regular tools", () => {
		const mockExecute = vi.fn();
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ status: "synced" }}
				onExecute={mockExecute}
			/>
		);

		const button = screen.getByRole("button", { name: /Check Status/i });
		fireEvent.click(button);

		expect(mockExecute).toHaveBeenCalledWith("GetSyncStatusTool", {
			status: "synced",
		});
	});

	it("redirects on ConnectQuickBooksTool execute", async () => {
		const mockUrl = "https://quickbooks.api.com/connect";
		api.getQBConnectUrl.mockResolvedValueOnce(mockUrl);

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={vi.fn()}
			/>
		);

		const button = screen.getByRole("button", { name: /Connect to QuickBooks/i });
		fireEvent.click(button);

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe(mockUrl);
		});
	});

	it("calls onExecute with error if getQBConnectUrl fails", async () => {
		const mockError = new Error("API failed");
		api.getQBConnectUrl.mockRejectedValueOnce(mockError);
		const mockExecute = vi.fn();

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockExecute}
			/>
		);

		const button = screen.getByRole("button", { name: /Connect to QuickBooks/i });
		fireEvent.click(button);

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(mockExecute).toHaveBeenCalledWith("ConnectQuickBooksTool", {
				error: "API failed",
			});
		});
	});
});

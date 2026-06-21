import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock the API service
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
	},
}));

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
		// Mock window.location
		delete window.location;
		window.location = { href: "" };
	});

	it("renders correctly for ConnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>
		);

		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Connect your QuickBooks Online account to synchronize invoices, customers, and payments automatically."
			)
		).toBeInTheDocument();
		expect(screen.getByRole("button")).toHaveTextContent("Connect to QuickBooks");
	});

	it("handles execution for ConnectQuickBooksTool by redirecting", async () => {
		const mockUrl = "https://example.com/oauth";
		api.getQBConnectUrl.mockResolvedValueOnce({ url: mockUrl });

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>
		);

		const button = screen.getByRole("button", { name: /Connect to QuickBooks/i });
		fireEvent.click(button);

		// Button should show loading state (refresh icon)
		expect(screen.getByText("refresh")).toBeInTheDocument();

		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalledTimes(1);
			expect(window.location.href).toBe(mockUrl);
		});

		// onExecute should NOT be called for connect
		expect(mockOnExecute).not.toHaveBeenCalled();
	});

	it("renders correctly for DisconnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>
		);

		expect(screen.getAllByText("Disconnect QuickBooks")[0]).toBeInTheDocument();
		expect(
			screen.getByText(
				"Disconnect your QuickBooks Online account. Your data will no longer sync automatically."
			)
		).toBeInTheDocument();
		expect(screen.getByRole("button")).toHaveTextContent("Disconnect QuickBooks");
	});

	it("handles execution for DisconnectQuickBooksTool by calling onExecute", async () => {
		const mockData = { some: "data" };
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>
		);

		const button = screen.getByRole("button", { name: /Disconnect QuickBooks/i });
		fireEvent.click(button);

		expect(mockOnExecute).toHaveBeenCalledTimes(1);
		expect(mockOnExecute).toHaveBeenCalledWith(
			"DisconnectQuickBooksTool",
			mockData
		);
		// getQBConnectUrl should NOT be called
		expect(api.getQBConnectUrl).not.toHaveBeenCalled();
	});

	it("displays executed state correctly", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>
		);

		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
		expect(button).toHaveTextContent("Connected");
	});
});

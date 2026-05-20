import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock api
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
		disconnectQB: vi.fn(),
	},
}));

describe("QuickBooksCard", () => {
	const originalLocation = window.location;
	const originalConfirm = window.confirm;

	beforeEach(() => {
		// Mock window.location
		delete window.location;
		window.location = { href: "" };

		// Mock window.confirm
		window.confirm = vi.fn(() => true);

		vi.clearAllMocks();
	});

	afterEach(() => {
		window.location = originalLocation;
		window.confirm = originalConfirm;
	});

	it("renders connect button for ConnectQuickBooksTool", () => {
		render(<QuickBooksCard tool="ConnectQuickBooksTool" />);
		expect(screen.getByText("Connect to QuickBooks")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Connect your QuickBooks Online account to sync customers, invoices, and payments.",
			),
		).toBeInTheDocument();
	});

	it("renders disconnect button for DisconnectQuickBooksTool", () => {
		render(<QuickBooksCard tool="DisconnectQuickBooksTool" />);
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Disconnect your QuickBooks Online account to stop synchronization.",
			),
		).toBeInTheDocument();
	});

	it("calls getQBConnectUrl and redirects on connect", async () => {
		const mockUrl = "https://quickbooks.com/connect";
		api.getQBConnectUrl.mockResolvedValue({ url: mockUrl });

		render(<QuickBooksCard tool="ConnectQuickBooksTool" />);
		const connectButton = screen.getByText("Connect to QuickBooks").closest("button");
		fireEvent.click(connectButton);

		expect(api.getQBConnectUrl).toHaveBeenCalled();
		await waitFor(() => {
			expect(window.location.href).toBe(mockUrl);
		});
	});

	it("handles connect error", async () => {
		api.getQBConnectUrl.mockRejectedValue(new Error("Connection failed"));

		render(<QuickBooksCard tool="ConnectQuickBooksTool" />);
		const connectButton = screen.getByText("Connect to QuickBooks").closest("button");
		fireEvent.click(connectButton);

		await waitFor(() => {
			expect(screen.getByText("Connection failed")).toBeInTheDocument();
		});
	});

	it("calls disconnectQB on disconnect confirmation", async () => {
		api.disconnectQB.mockResolvedValue({});
		const onExecute = vi.fn();

		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				onExecute={onExecute}
			/>,
		);
		const disconnectButton = screen.getByText("Disconnect QuickBooks").closest("button");
		fireEvent.click(disconnectButton);

		expect(window.confirm).toHaveBeenCalled();
		expect(api.disconnectQB).toHaveBeenCalled();
		await waitFor(() => {
			expect(
				screen.getByText("QuickBooks disconnected successfully."),
			).toBeInTheDocument();
		});
		expect(onExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", {
			status: "disconnected",
		});
	});

	it("does not call disconnectQB if cancelled", async () => {
		window.confirm.mockReturnValue(false);

		render(<QuickBooksCard tool="DisconnectQuickBooksTool" />);
		const disconnectButton = screen.getByText("Disconnect QuickBooks").closest("button");
		fireEvent.click(disconnectButton);

		expect(window.confirm).toHaveBeenCalled();
		expect(api.disconnectQB).not.toHaveBeenCalled();
	});

	it("renders executed state correctly", () => {
		render(<QuickBooksCard tool="ConnectQuickBooksTool" isExecuted={true} />);
		expect(screen.getByText("Completed")).toBeInTheDocument();
		expect(screen.queryByText("Connect to QuickBooks")).not.toBeInTheDocument();
	});
});

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import QuickBooksCard from "./QuickBooksCard";
import React from "react";

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	it("renders Connect state correctly", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{ connected: false }}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("QuickBooks Integration")).toBeInTheDocument();
		expect(
			screen.getByText("Not connected to accounting software"),
		).toBeInTheDocument();
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
	});

	it("renders Disconnect state correctly", () => {
		const data = {
			connected: true,
			last_sync: "2023-10-27T10:00:00Z",
		};

		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("CONNECTED")).toBeInTheDocument();
		expect(screen.getByText(/Last Synced:/)).toBeInTheDocument();
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
	});

	it("renders Sync status correctly", () => {
		const data = {
			connected: true,
			last_sync: "2023-10-27T10:00:00Z",
		};

		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Sync Status")).toBeInTheDocument();
		expect(screen.getByText("Active")).toBeInTheDocument();
		expect(screen.getByText("Sync Now")).toBeInTheDocument();
	});

	it("executes connect action", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{ connected: false }}
				onExecute={mockOnExecute}
			/>,
		);

		const button = screen.getByText("Connect QuickBooks");
		fireEvent.click(button);

		expect(mockOnExecute).toHaveBeenCalledWith("ConnectQuickBooksTool", {
			action: "connect",
		});
	});

	it("executes disconnect action", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{ connected: true }}
				onExecute={mockOnExecute}
			/>,
		);

		const button = screen.getByText("Disconnect QuickBooks");
		fireEvent.click(button);

		expect(mockOnExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", {
			action: "disconnect",
		});
	});

	it("executes sync action", () => {
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ connected: true }}
				onExecute={mockOnExecute}
			/>,
		);

		const button = screen.getByText("Sync Now");
		fireEvent.click(button);

		expect(mockOnExecute).toHaveBeenCalledWith("GetSyncStatusTool", {
			action: "sync_now",
		});
	});

	it("handles Never synced date", () => {
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ connected: true, last_sync: null }}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Last Synced: Never")).toBeInTheDocument();
	});
});

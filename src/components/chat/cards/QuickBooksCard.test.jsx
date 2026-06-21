import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import QuickBooksCard from "./QuickBooksCard";

// Mock the API and Toast context
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(() => "http://mock-qb-url.com"),
	},
}));

vi.mock("../../../context/ToastContext", () => ({
	useToast: () => ({
		showToast: vi.fn(),
	}),
}));

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	// Mock window.location
	const originalWindowLocation = window.location;

	beforeEach(() => {
		delete window.location;
		window.location = { href: "" };
		vi.clearAllMocks();
	});

	afterEach(() => {
		window.location = originalWindowLocation;
	});

	it("renders correctly with ConnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getAllByText(/Connect to QuickBooks/i)[0]).toBeInTheDocument();
		expect(
			screen.getByText(/Link your QuickBooks account to sync customers/i),
		).toBeInTheDocument();
	});

	it("redirects to QB connect URL when executing ConnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByRole("button", { name: /Connect QuickBooks/i }));
		expect(window.location.href).toBe("http://mock-qb-url.com");
		expect(mockOnExecute).not.toHaveBeenCalled();
	});

	it("calls onExecute for DisconnectQuickBooksTool", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{ foo: "bar" }}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByRole("button", { name: /Disconnect/i }));
		expect(mockOnExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", {
			foo: "bar",
		});
	});

	it("displays Executed state correctly", () => {
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{}}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText(/Action Executed/i)).toBeInTheDocument();
		expect(screen.queryByText(/Check Status/i)).not.toBeInTheDocument();
	});
});

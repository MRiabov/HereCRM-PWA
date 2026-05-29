import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";
import ManageServiceCard from "./ManageServiceCard";
import BillingStatusCard from "./BillingStatusCard";
import ManageEmployeesCard from "./ManageEmployeesCard";
import ExitDataManagementCard from "./ExitDataManagementCard";
import QuickBooksCard from "./QuickBooksCard";

// Mock api service
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(() => Promise.resolve({ url: "http://mock-qb-url" })),
	},
}));

// Mock window.open
const mockOpen = vi.fn();
window.open = mockOpen;

describe("UpdateSettingsCard", () => {
	it("renders settings fields correctly", () => {
		const data = {
			workflow_invoicing: "AUTOMATIC",
			seat_count: 5,
			stripe_connected: true,
		};
		const onExecute = vi.fn();

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Invoicing")).toBeInTheDocument();
		expect(screen.getByText("Seat Count")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
	});

	it("executes with updated data", () => {
		const data = { seat_count: 5 };
		const onExecute = vi.fn();

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		const input = screen.getByText("5"); // EditableField renders value
		fireEvent.click(input); // Click to edit
		const editInput = screen.getByDisplayValue("5");
		fireEvent.change(editInput, { target: { value: "10" } });
		fireEvent.blur(editInput);

		const button = screen.getByText("Apply Changes");
		fireEvent.click(button);

		expect(onExecute).toHaveBeenCalledWith(
			"UpdateSettingsTool",
			expect.objectContaining({ seat_count: 10 }),
		);
	});
});

describe("ManageServiceCard", () => {
	it("renders add service form", () => {
		const onExecute = vi.fn();
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Create Service")).toBeInTheDocument();
		expect(screen.getByText("Service Name")).toBeInTheDocument();
	});

	it("renders delete confirmation", () => {
		const data = { id: 1, name: "Test Service" };
		const onExecute = vi.fn();
		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
		expect(
			screen.getByText("Are you sure you want to delete the service:"),
		).toBeInTheDocument();
		expect(screen.getByText("Test Service")).toBeInTheDocument();
	});
});

describe("BillingStatusCard", () => {
	it("renders billing info", () => {
		const data = { seat_count: 3, stripe_connected: true };
		const onExecute = vi.fn();
		render(
			<BillingStatusCard
				tool="GetBillingStatusTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
		expect(screen.getByText("Refresh Status")).toBeInTheDocument();
	});
});

describe("ManageEmployeesCard", () => {
	it("renders employee list", () => {
		const data = {
			employees: [
				{ id: 1, name: "Alice", role: "MANAGER" },
				{ id: 2, name: "Bob", role: "EMPLOYEE" },
			],
		};
		const onExecute = vi.fn();
		render(
			<ManageEmployeesCard
				tool="ManageEmployeesTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Alice")).toBeInTheDocument();
		expect(screen.getByText("Bob")).toBeInTheDocument();
		expect(screen.getAllByTitle("Promote")).toHaveLength(2);
	});

	it("renders promote confirmation", () => {
		const data = { id: 2, name: "Bob", role: "EMPLOYEE" };
		const onExecute = vi.fn();
		render(
			<ManageEmployeesCard
				tool="PromoteUserTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Confirm Promotion")).toBeInTheDocument();
		expect(screen.getByText("Bob")).toBeInTheDocument();
	});
});

describe("ExitDataManagementCard", () => {
	it("renders exit confirmation", () => {
		const onExecute = vi.fn();
		render(
			<ExitDataManagementCard
				tool="ExitDataManagementTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Confirm Exit")).toBeInTheDocument();
		expect(screen.getByText(/Data Management Mode/i)).toBeInTheDocument();
	});
});

describe("QuickBooksCard", () => {
	it("renders connect button", () => {
		const onExecute = vi.fn();
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
	});

	it("renders status info", () => {
		const data = {
			connected: true,
			last_sync: "2023-01-01T12:00:00Z",
			status: "SUCCESS",
		};
		const onExecute = vi.fn();
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("ACTIVE")).toBeInTheDocument();
		expect(screen.getByText("SUCCESS")).toBeInTheDocument();
	});
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import UpdateSettingsCard from "./UpdateSettingsCard";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock api
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
	},
}));

describe("ManageServiceCard", () => {
	const mockData = {
		name: "AC Repair",
		description: "Fix AC",
		price: 150,
		duration: 60,
	};
	const mockOnExecute = vi.fn();

	it("renders AddServiceTool correctly", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("New Service Draft")).toBeInTheDocument();
		expect(screen.getByText("AC Repair")).toBeInTheDocument();
		expect(screen.getByText("Create Service")).toBeInTheDocument();
	});

	it("renders EditServiceTool correctly", () => {
		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Edit Service")).toBeInTheDocument();
		expect(screen.getByText("Update Service")).toBeInTheDocument();
	});

	it("renders DeleteServiceTool correctly", () => {
		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Delete Service")).toBeInTheDocument();
		expect(
			screen.getByText(/Are you sure you want to delete/),
		).toBeInTheDocument();
		expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
	});

	it("calls onExecute with updated data", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		// Click to edit name
		fireEvent.click(screen.getByText("AC Repair"));
		const input = screen.getByDisplayValue("AC Repair");
		fireEvent.change(input, { target: { value: "AC Maintenance" } });
		fireEvent.keyDown(input, { key: "Enter" });

		fireEvent.click(screen.getByText("Create Service"));

		expect(mockOnExecute).toHaveBeenCalledWith(
			"AddServiceTool",
			expect.objectContaining({
				name: "AC Maintenance",
				price: 150,
			}),
		);
	});
});

describe("UpdateSettingsCard", () => {
	const mockData = {
		company_name: "Cool AC",
		enable_notifications: true,
		max_radius: 50,
	};
	const mockOnExecute = vi.fn();

	it("renders settings correctly", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("General Settings")).toBeInTheDocument();
		expect(screen.getByText("Company Name")).toBeInTheDocument();
		expect(screen.getByText("Cool AC")).toBeInTheDocument();
		expect(screen.getByText("Enable Notifications")).toBeInTheDocument();
		expect(screen.getByText("ENABLED")).toBeInTheDocument();
	});

	it("toggles boolean values", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		const toggle = screen.getByText("ENABLED");
		fireEvent.click(toggle);
		expect(screen.getByText("DISABLED")).toBeInTheDocument();
	});

	it("renders read-only for GetWorkflowSettingsTool", () => {
		render(
			<UpdateSettingsCard
				tool="GetWorkflowSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.queryByText("Save Settings")).not.toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument(); // Read only format
	});
});

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		// Stub location
		vi.stubGlobal("location", { href: "" });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("renders ConnectQuickBooksTool correctly", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{ connected: false }}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Not Connected")).toBeInTheDocument();
		expect(screen.getByText("Connect to QuickBooks")).toBeInTheDocument();
	});

	it("handles connection click", async () => {
		api.getQBConnectUrl.mockResolvedValue({
			auth_url: "http://test-qb-url.com",
		});

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				data={{ connected: false }}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Connect to QuickBooks"));

		expect(mockOnExecute).toHaveBeenCalledWith("ConnectQuickBooksTool", {});
		await waitFor(() => {
			expect(api.getQBConnectUrl).toHaveBeenCalled();
			expect(window.location.href).toBe("http://test-qb-url.com");
		});
	});

	it("renders DisconnectQuickBooksTool correctly", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				data={{ connected: true, last_sync: "Yesterday" }}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
		expect(screen.getByText("Disconnect")).toBeInTheDocument();
	});
});

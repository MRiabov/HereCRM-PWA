import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import UpdateSettingsCard from "./UpdateSettingsCard";
import QuickBooksCard from "./QuickBooksCard";

describe("ManageServiceCard", () => {
	const mockOnExecute = vi.fn();

	it("renders Add Service mode correctly", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Add New Service")).toBeInTheDocument();
		expect(screen.getByText("Save Service")).toBeInTheDocument();
	});

	it("renders Edit Service mode correctly", () => {
		const data = {
			id: "1",
			name: "Test Service",
			description: "Test Description",
			price: 100,
			duration: 60,
		};
		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Edit Service")).toBeInTheDocument();
		expect(screen.getByText("Test Service")).toBeInTheDocument();
		expect(screen.getByText("Test Description")).toBeInTheDocument();
	});

	it("renders Delete Service mode correctly", () => {
		const data = { id: "1", name: "Test Service" };
		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Delete Service")).toBeInTheDocument();
		expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
	});

	it("calls onExecute with correct data", () => {
		const data = { name: "New Service" };
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		fireEvent.click(screen.getByText("Save Service"));
		expect(mockOnExecute).toHaveBeenCalledWith(
			"AddServiceTool",
			expect.objectContaining({ name: "New Service" }),
		);
	});

	it("updates fields when edited", () => {
		const data = { name: "Old Name" };
		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		// Click to edit
		fireEvent.click(screen.getByText("Old Name"));

		// Change value
		const input = screen.getByDisplayValue("Old Name");
		fireEvent.change(input, { target: { value: "New Name" } });
		fireEvent.blur(input);

		fireEvent.click(screen.getByText("Save Service"));

		expect(mockOnExecute).toHaveBeenCalledWith(
			"EditServiceTool",
			expect.objectContaining({ name: "New Name" }),
		);
	});
});

describe("UpdateSettingsCard", () => {
	const mockOnExecute = vi.fn();

	it("renders settings correctly", () => {
		const data = { marketingEnabled: true, companyName: "Test Co" };
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getAllByText("Update Settings").length).toBeGreaterThan(0);
		expect(screen.getByText("Marketing Enabled")).toBeInTheDocument();
		expect(screen.getByText("Company Name")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByText("Test Co")).toBeInTheDocument();
	});

	it("toggles boolean settings", () => {
		const data = { marketingEnabled: true };
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const toggle = screen.getByText("Enabled").closest("div");
		fireEvent.click(toggle);

		fireEvent.click(screen.getByRole("button", { name: /Update Settings/i }));

		expect(mockOnExecute).toHaveBeenCalledWith(
			"UpdateSettingsTool",
			expect.objectContaining({ marketingEnabled: false }),
		);
	});
});

describe("QuickBooksCard", () => {
	const mockOnExecute = vi.fn();

	it("renders Connect mode correctly", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Connect to QuickBooks")).toBeInTheDocument();
	});

	it("renders Disconnect mode correctly", () => {
		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Disconnect")).toBeInTheDocument();
	});

	it("renders Sync Status mode correctly", () => {
		const data = { connected: true, lastSync: "2023-01-01T12:00:00Z" };
		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("QuickBooks Sync Status")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
		expect(screen.getByText("Refresh Status")).toBeInTheDocument();
	});

	it("calls onExecute when button clicked", () => {
		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				onExecute={mockOnExecute}
			/>,
		);
		fireEvent.click(screen.getByText("Connect to QuickBooks"));
		expect(mockOnExecute).toHaveBeenCalledWith(
			"ConnectQuickBooksTool",
			undefined,
		);
	});
});

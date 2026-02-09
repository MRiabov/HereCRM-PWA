import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import UpdateSettingsCard from "./UpdateSettingsCard";
import React from "react";

// Mock EditableField as it uses internal state
vi.mock("../EditableField", () => ({
	default: ({ value, onChange, className, placeholder, ...props }) => (
		<input
			data-testid="editable-field"
			value={value}
			onChange={(e) => onChange(e.target.value)}
			className={className}
			placeholder={placeholder}
			{...props}
		/>
	),
}));

describe("UpdateSettingsCard", () => {
	const mockOnExecute = vi.fn();

	it("renders correctly with settings data", () => {
		const data = {
			workflow_invoicing: "manual",
			workflow_enable_reminders: true,
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		// Check title
		expect(screen.getByText("Settings Update")).toBeInTheDocument();

		// Check keys are formatted
		expect(screen.getByText("Workflow Invoicing")).toBeInTheDocument();
		expect(screen.getByText("Workflow Enable Reminders")).toBeInTheDocument();

		// Check values
		expect(screen.getByDisplayValue("manual")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument(); // Boolean button
	});

	it("renders correctly for UpdateWorkflowSettingsTool", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateWorkflowSettingsTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Workflow Settings")).toBeInTheDocument();
	});

	it("toggles boolean values", () => {
		const data = {
			feature_flag: false,
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const toggleButton = screen.getByText("Disabled");
		fireEvent.click(toggleButton);

		expect(screen.getByText("Enabled")).toBeInTheDocument();
	});

	it("updates string values via EditableField", () => {
		const data = {
			site_name: "Old Name",
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const input = screen.getByDisplayValue("Old Name");
		fireEvent.change(input, { target: { value: "New Name" } });

		expect(input.value).toBe("New Name");
	});

	it("calls onExecute with updated data", () => {
		const data = {
			site_name: "Initial Name",
			is_active: false,
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		// Change name
		const input = screen.getByDisplayValue("Initial Name");
		fireEvent.change(input, { target: { value: "Updated Name" } });

		// Toggle boolean
		const toggleButton = screen.getByText("Disabled");
		fireEvent.click(toggleButton);

		// Click confirm
		const confirmButton = screen.getByText("Confirm Updates");
		fireEvent.click(confirmButton);

		expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", {
			site_name: "Updated Name",
			is_active: true,
		});
	});

	it("renders in executed state", () => {
		const data = {
			site_name: "Final Name",
			is_active: true,
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("UPDATED")).toBeInTheDocument();
		expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		expect(screen.getByText("Final Name")).toBeInTheDocument(); // Rendered as text, not input (impl detail check)
		expect(screen.queryByTestId("editable-field")).not.toBeInTheDocument(); // Should be text span
	});
});

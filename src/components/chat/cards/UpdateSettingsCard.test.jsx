import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";
import UpdateSettingsCard from "./UpdateSettingsCard";

describe("UpdateSettingsCard", () => {
	const mockOnExecute = vi.fn();
	const toolName = "UpdateSettingsTool";
	const data = {
		marketing_enabled: true,
		notificationSound: false,
		theme_mode: "dark",
		api_key_value: "12345",
	};

	it("renders correctly with data", () => {
		render(
			<UpdateSettingsCard
				tool={toolName}
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		// Check formatted keys
		expect(screen.getByText("Marketing Enabled")).toBeInTheDocument();
		expect(screen.getByText("Notification Sound")).toBeInTheDocument();
		expect(screen.getByText("Theme Mode")).toBeInTheDocument();
		expect(screen.getByText("Api Key Value")).toBeInTheDocument();

		// Check formatted values
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByText("Disabled")).toBeInTheDocument();
		expect(screen.getByText("dark")).toBeInTheDocument();
		expect(screen.getByText("12345")).toBeInTheDocument();
	});

	it("handles UpdateWorkflowSettingsTool title", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateWorkflowSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);
		expect(screen.getByText("Update Workflow")).toBeInTheDocument();
	});

	it("calls onExecute when button is clicked", () => {
		render(
			<UpdateSettingsCard
				tool={toolName}
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const button = screen.getByRole("button", { name: /confirm updates/i });
		fireEvent.click(button);

		expect(mockOnExecute).toHaveBeenCalledWith(toolName, data);
	});

	it("displays executed state correctly", () => {
		render(
			<UpdateSettingsCard
				tool={toolName}
				data={data}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		const button = screen.getByRole("button", { name: /settings updated/i });
		expect(button).toBeDisabled();
	});

	it("renders message when no data is provided", () => {
		render(
			<UpdateSettingsCard tool={toolName} data={{}} onExecute={mockOnExecute} />,
		);
		expect(screen.getByText("No settings to update.")).toBeInTheDocument();
	});
});

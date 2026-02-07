import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";

describe("UpdateSettingsCard", () => {
	const mockOnExecute = vi.fn();

	it("renders UpdateSettingsTool correctly", () => {
		const data = { setting_key: "timezone", setting_value: "UTC" };
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Update Settings")).toBeInTheDocument();
		expect(screen.getByText("Timezone")).toBeInTheDocument();
		expect(screen.getByText("UTC")).toBeInTheDocument();
		expect(screen.getByText("Confirm Update")).toBeInTheDocument();
	});

	it("renders UpdateWorkflowSettingsTool correctly", () => {
		const data = {
			invoicing: true,
			quoting: false,
			payment_timing: "Immediate",
		};
		render(
			<UpdateSettingsCard
				tool="UpdateWorkflowSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Invoicing")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument(); // true -> Enabled
		expect(screen.getByText("Quoting")).toBeInTheDocument();
		expect(screen.getByText("Disabled")).toBeInTheDocument(); // false -> Disabled
		expect(screen.getByText("Payment Timing")).toBeInTheDocument();
		expect(screen.getByText("Immediate")).toBeInTheDocument();
	});

	it("calls onExecute when confirmed", () => {
		const data = { setting_key: "timezone", setting_value: "UTC" };
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Confirm Update"));
		expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", data);
	});

	it("renders executed state correctly", () => {
		const data = { setting_key: "timezone", setting_value: "UTC" };
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		expect(screen.getByText("Updated")).toBeInTheDocument();
		const button = screen.getByText("Updated").closest("button");
		expect(button).toBeDisabled();
	});
});

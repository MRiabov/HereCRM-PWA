import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";

describe("UpdateSettingsCard", () => {
	const mockData = {
		business_name: "Test Business",
		enable_marketing: true,
		max_employees: 5,
	};
	const mockOnExecute = vi.fn();

	it("renders correctly with data", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Update Settings")).toBeInTheDocument();
		expect(screen.getByText("Business Name")).toBeInTheDocument();
		expect(screen.getByText("Test Business")).toBeInTheDocument();
		expect(screen.getByText("Enable Marketing")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByText("Max Employees")).toBeInTheDocument();
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("calls onExecute when Confirm Update button is clicked", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Confirm Update"));
		expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", mockData);
	});

	it("renders in executed state", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={mockData}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		expect(screen.getByText("Updated")).toBeInTheDocument();
		const button = screen.getByText("Updated").closest("button");
		expect(button).toBeDisabled();
	});

	it("handles empty data gracefully", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("No settings changes provided.")).toBeInTheDocument();
		const button = screen.getByText("Confirm Update").closest("button");
		expect(button).toBeDisabled();
	});
});

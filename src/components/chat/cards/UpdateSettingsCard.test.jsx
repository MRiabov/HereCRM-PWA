import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";
import { useSettings } from "../../../context/SettingsContext";

// Mock useSettings
vi.mock("../../../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

describe("UpdateSettingsCard", () => {
	const mockUpdateSettings = vi.fn();
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		useSettings.mockReturnValue({
			updateSettings: mockUpdateSettings,
		});
		mockUpdateSettings.mockClear();
		mockOnExecute.mockClear();
	});

	it("renders correctly with data", () => {
		const data = {
			workflow_invoicing: "automatic",
			enable_reminders: true,
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Update Settings")).toBeInTheDocument();
		// The key display logic capitalizes and replaces underscores
		expect(screen.getByText("workflow invoicing:")).toBeInTheDocument();
		expect(screen.getByText("automatic")).toBeInTheDocument();
		expect(screen.getByText("enable reminders:")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
	});

	it("calls updateSettings and onExecute on confirm", async () => {
		mockUpdateSettings.mockResolvedValue({});
		const data = { foo: "bar" };

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Confirm Update"));

		await waitFor(() => {
			expect(mockUpdateSettings).toHaveBeenCalledWith(data);
			expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", data);
			expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		});
	});

	it("handles errors gracefully", async () => {
		mockUpdateSettings.mockRejectedValue(new Error("Update failed"));
		const data = { foo: "bar" };

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText("Confirm Update"));

		await waitFor(() => {
			expect(mockUpdateSettings).toHaveBeenCalled();
			expect(screen.getByText("Update failed")).toBeInTheDocument();
		});
	});

	it("handles object values in display", () => {
		const data = {
			complex_setting: { nested: "value" },
		};

		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText('{"nested":"value"}')).toBeInTheDocument();
	});
});

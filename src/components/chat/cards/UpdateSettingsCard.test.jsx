import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";

// Mock EditableField
vi.mock("../EditableField", () => ({
	default: ({ value, onChange, className }) => (
		<input
			data-testid="editable-field"
			className={className}
			value={value}
			onChange={(e) => onChange(e.target.value)}
		/>
	),
}));

describe("UpdateSettingsCard", () => {
	const mockTool = "UpdateSettingsTool";
	const mockData = {
		enable_marketing: true,
		api_key: "12345",
	};
	const mockOnExecute = vi.fn();

	it("renders correctly with data", () => {
		render(
			<UpdateSettingsCard
				tool={mockTool}
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Enable Marketing")).toBeInTheDocument();
		expect(screen.getByText("Api Key")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByDisplayValue("12345")).toBeInTheDocument();
	});

	it("toggles boolean values", () => {
		render(
			<UpdateSettingsCard
				tool={mockTool}
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		const toggleText = screen.getByText("Enabled");
		// Click the parent div (role=button) which has the handler
		fireEvent.click(toggleText.closest('[role="button"]'));

		expect(screen.getByText("Disabled")).toBeInTheDocument();
	});

	it("updates text values", () => {
		render(
			<UpdateSettingsCard
				tool={mockTool}
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		const input = screen.getByDisplayValue("12345");
		fireEvent.change(input, { target: { value: "67890" } });

		expect(screen.getByDisplayValue("67890")).toBeInTheDocument();
	});

	it("calls onExecute with updated data", () => {
		render(
			<UpdateSettingsCard
				tool={mockTool}
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		// Toggle boolean
		fireEvent.click(screen.getByText("Enabled").closest('[role="button"]'));
		// Change text
		fireEvent.change(screen.getByDisplayValue("12345"), {
			target: { value: "new_key" },
		});

		fireEvent.click(screen.getByText("Confirm Update"));

		expect(mockOnExecute).toHaveBeenCalledWith(mockTool, {
			enable_marketing: false,
			api_key: "new_key",
		});
	});

	it("renders executed state correctly", () => {
		render(
			<UpdateSettingsCard
				tool={mockTool}
				data={mockData}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Settings Updated")).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Settings Updated/i }),
		).toBeDisabled();
	});
});

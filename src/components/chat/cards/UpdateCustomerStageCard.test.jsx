import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UpdateCustomerStageCard from "./UpdateCustomerStageCard";

describe("UpdateCustomerStageCard", () => {
	const mockData = {
		customer_id: 123,
		customer_name: "Test Customer",
		pipeline_stage: "NEW_LEAD",
	};

	const mockOnExecute = vi.fn();

	it("renders correctly with provided data", () => {
		render(
			<UpdateCustomerStageCard
				tool="UpdateCustomerStageTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Test Customer")).toBeInTheDocument();
		expect(screen.getByText("Update Stage")).toBeInTheDocument();
		const select = screen.getByRole("combobox");
		expect(select).toBeInTheDocument();
		expect(select.value).toBe("NEW_LEAD");
	});

	it("renders default customer name if not provided", () => {
		render(
			<UpdateCustomerStageCard
				tool="UpdateCustomerStageTool"
				data={{ ...mockData, customer_name: undefined }}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Unknown Customer")).toBeInTheDocument();
	});

	it("allows changing the stage", () => {
		render(
			<UpdateCustomerStageCard
				tool="UpdateCustomerStageTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		const select = screen.getByRole("combobox");
		fireEvent.change(select, { target: { value: "CONTACTED" } });

		expect(select.value).toBe("CONTACTED");
	});

	it("calls onExecute with updated stage when saved", () => {
		render(
			<UpdateCustomerStageCard
				tool="UpdateCustomerStageTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		const select = screen.getByRole("combobox");
		fireEvent.change(select, { target: { value: "CONTACTED" } });

		const saveButton = screen.getByText("Save Changes");
		fireEvent.click(saveButton);

		expect(mockOnExecute).toHaveBeenCalledWith("UpdateCustomerStageTool", {
			...mockData,
			pipeline_stage: "CONTACTED",
		});
	});

	it("renders executed state correctly", () => {
		render(
			<UpdateCustomerStageCard
				tool="UpdateCustomerStageTool"
				data={mockData}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Stage Updated")).toBeInTheDocument();
		expect(screen.getByText("Changes Saved")).toBeInTheDocument();
		const button = screen.getByText("Changes Saved").closest("button");
		expect(button).toBeDisabled();
	});
});

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import OwnerToolsCard from "./OwnerToolsCard";

describe("OwnerToolsCard", () => {
	const mockOnExecute = vi.fn();

	it("renders correctly with UpdateSettingsTool", () => {
		render(
			<OwnerToolsCard
				tool="UpdateSettingsTool"
				data={{ companyName: "Test Co" }}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText(/Owner Action: UpdateSettings/i)).toBeInTheDocument();
		expect(
			screen.getByText(/Update your business settings/i),
		).toBeInTheDocument();
		expect(screen.getByText(/Test Co/i)).toBeInTheDocument();
	});

	it("calls onExecute when Execute button is clicked", () => {
		render(
			<OwnerToolsCard
				tool="ManageEmployeesTool"
				data={{ employeeId: 1 }}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.click(screen.getByText(/Execute ManageEmployees/i));
		expect(mockOnExecute).toHaveBeenCalledWith("ManageEmployeesTool", {
			employeeId: 1,
		});
	});

	it("displays Executed state correctly", () => {
		render(
			<OwnerToolsCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText(/Action Executed/i)).toBeInTheDocument();
		expect(screen.queryByText(/Execute AddService/i)).not.toBeInTheDocument();
	});
});

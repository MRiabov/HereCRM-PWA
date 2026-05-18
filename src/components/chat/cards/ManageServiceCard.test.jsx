import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ManageServiceCard from "./ManageServiceCard";
import React from "react";

// Mock EditableField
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

describe("ManageServiceCard", () => {
	const mockOnExecute = vi.fn();

	it("renders correctly for AddServiceTool", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Create New Service")).toBeInTheDocument();
		expect(screen.getByText("Service Name")).toBeInTheDocument();
		expect(screen.getByText("Description")).toBeInTheDocument();
		expect(screen.getByText("Default Price")).toBeInTheDocument();
		expect(screen.getByText("Duration (min)")).toBeInTheDocument();
		expect(screen.getByText("Create Service")).toBeInTheDocument();
	});

	it("renders correctly for EditServiceTool", () => {
		const data = {
			id: "123",
			name: "Test Service",
			description: "Test Desc",
			default_price: 100,
			estimated_duration: 60,
		};

		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Edit Service")).toBeInTheDocument();
		expect(screen.getByDisplayValue("Test Service")).toBeInTheDocument();
		expect(screen.getByDisplayValue("Test Desc")).toBeInTheDocument();
		expect(screen.getByDisplayValue("100")).toBeInTheDocument();
		expect(screen.getByDisplayValue("60")).toBeInTheDocument();
		expect(screen.getByText("Save Changes")).toBeInTheDocument();
	});

	it("renders correctly for DeleteServiceTool", () => {
		const data = {
			id: "123",
			name: "Service To Delete",
			description: "This service will be deleted",
		};

		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Delete Service")).toBeInTheDocument();
		expect(
			screen.getByText("Are you sure you want to delete this service?"),
		).toBeInTheDocument();
		expect(screen.getByText("Service To Delete")).toBeInTheDocument();
		expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
	});

	it("updates fields and executes for AddServiceTool", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		const nameInput = screen.getByPlaceholderText("e.g. Standard Cleaning");
		fireEvent.change(nameInput, { target: { value: "New Cleaning" } });

		const priceInput = screen.getByPlaceholderText("0.00");
		fireEvent.change(priceInput, { target: { value: "50" } });

		const durationInput = screen.getByPlaceholderText("60");
		fireEvent.change(durationInput, { target: { value: "90" } });

		const createButton = screen.getByText("Create Service");
		fireEvent.click(createButton);

		expect(mockOnExecute).toHaveBeenCalledWith("AddServiceTool", {
			id: "",
			name: "New Cleaning",
			description: "",
			price: 50,
			duration: 90,
			default_price: 50,
			estimated_duration: 90,
		});
	});

	it("executes delete confirmation", () => {
		const data = {
			id: "123",
			name: "Service To Delete",
		};

		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const confirmButton = screen.getByText("Confirm Delete");
		fireEvent.click(confirmButton);

		expect(mockOnExecute).toHaveBeenCalledWith("DeleteServiceTool", {
			id: "123",
			confirm: true,
		});
	});

	it("renders executed state", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{ name: "New Service" }}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("CREATED")).toBeInTheDocument();
		expect(screen.getByText("Service Created")).toBeInTheDocument();
		const button = screen.getByRole("button", { name: /Service Created/i });
		expect(button).toBeDisabled();
	});
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import { api } from "../../../services/api";

// Mock API
vi.mock("../../../services/api", () => ({
	api: {
		createService: vi.fn(),
		updateService: vi.fn(),
		deleteService: vi.fn(),
	},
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

		expect(screen.getByText("New Service")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("Service Name")).toBeInTheDocument();
		expect(screen.getByText("Create Service")).toBeInTheDocument();
	});

	it("renders correctly for EditServiceTool", () => {
		const data = {
			id: 123,
			name: "Test Service",
			default_price: 100,
			estimated_duration: 60,
			description: "Test Description",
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
		expect(screen.getByDisplayValue("100")).toBeInTheDocument();
		expect(screen.getByText("Update Service")).toBeInTheDocument();
	});

	it("renders correctly for DeleteServiceTool", () => {
		const data = {
			id: 123,
			name: "Test Service",
			price: 100,
		};

		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getAllByText("Delete Service").length).toBeGreaterThan(0);
		expect(
			screen.getByText("Are you sure you want to delete this service?"),
		).toBeInTheDocument();
		expect(screen.getByText("Test Service")).toBeInTheDocument();
		// Button text check
		const buttons = screen.getAllByRole("button");
		expect(buttons[0]).toHaveTextContent("Delete Service");
	});

	it("calls api.createService on submit for AddServiceTool", async () => {
		api.createService.mockResolvedValue({ id: 1 });

		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.change(screen.getByPlaceholderText("Service Name"), {
			target: { value: "New Service" },
		});
		fireEvent.click(screen.getByText("Create Service"));

		await waitFor(() => {
			expect(api.createService).toHaveBeenCalledWith(
				expect.objectContaining({ name: "New Service" }),
			);
			expect(mockOnExecute).toHaveBeenCalled();
			expect(screen.getByText("Service Added Successfully")).toBeInTheDocument();
		});
	});

	it("calls api.updateService on submit for EditServiceTool", async () => {
		api.updateService.mockResolvedValue({ id: 123 });
		const data = { id: 123, name: "Old Name" };

		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		fireEvent.change(screen.getByDisplayValue("Old Name"), {
			target: { value: "Updated Name" },
		});
		fireEvent.click(screen.getByText("Update Service"));

		await waitFor(() => {
			expect(api.updateService).toHaveBeenCalledWith(
				123,
				expect.objectContaining({ name: "Updated Name" }),
			);
			expect(mockOnExecute).toHaveBeenCalled();
			expect(
				screen.getByText("Service Updated Successfully"),
			).toBeInTheDocument();
		});
	});

	it("calls api.deleteService on submit for DeleteServiceTool", async () => {
		api.deleteService.mockResolvedValue({});
		const data = { id: 123, name: "To Delete" };

		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={data}
				onExecute={mockOnExecute}
			/>,
		);

		const buttons = screen.getAllByRole("button");
		fireEvent.click(buttons[0]);

		await waitFor(() => {
			expect(api.deleteService).toHaveBeenCalledWith(123);
			expect(mockOnExecute).toHaveBeenCalled();
			expect(
				screen.getByText("Service Deleted Successfully"),
			).toBeInTheDocument();
		});
	});
});

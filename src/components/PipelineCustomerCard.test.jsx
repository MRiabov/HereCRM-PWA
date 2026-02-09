import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PipelineCustomerCard from "./PipelineCustomerCard";

describe("PipelineCustomerCard", () => {
	const mockCustomer = {
		id: "1",
		name: "John Doe",
		pipeline_stage: "CONTACTED",
		job_count: 5,
		total_value: 1000,
		phone: "1234567890",
	};

	const mockOnStatusChange = vi.fn();
	const mockNavigate = vi.fn();
	const mockSettings = { workflow_show_whatsapp_button: true };

	it("renders customer details correctly", () => {
		render(
			<PipelineCustomerCard
				customer={mockCustomer}
				onStatusChange={mockOnStatusChange}
				navigate={mockNavigate}
				settings={mockSettings}
			/>,
		);

		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText(/5 Jobs/)).toBeInTheDocument();
		expect(screen.getByText(/Lead/)).toBeInTheDocument(); // CONTACTED maps to Lead
	});

	it("calls onStatusChange when status is changed", () => {
		render(
			<PipelineCustomerCard
				customer={mockCustomer}
				onStatusChange={mockOnStatusChange}
				navigate={mockNavigate}
				settings={mockSettings}
			/>,
		);

		const select = screen.getByDisplayValue("Lead");
		fireEvent.change(select, { target: { value: "QUOTED" } });

		expect(mockOnStatusChange).toHaveBeenCalledWith("1", "QUOTED");
	});

	it("calls navigate when view profile is clicked", () => {
		render(
			<PipelineCustomerCard
				customer={mockCustomer}
				onStatusChange={mockOnStatusChange}
				navigate={mockNavigate}
				settings={mockSettings}
			/>,
		);

		fireEvent.click(screen.getByText("View Profile"));
		expect(mockNavigate).toHaveBeenCalledWith("/clients/1");
	});
});

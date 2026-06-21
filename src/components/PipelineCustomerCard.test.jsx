import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PipelineCustomerCard from "./PipelineCustomerCard";

describe("PipelineCustomerCard", () => {
	const mockCustomer = {
		id: 1,
		name: "Alice Smith",
		phone: "1234567890",
		pipeline_stage: "CONTACTED",
		job_count: 5,
		total_value: 1000,
	};

	const mockProps = {
		customer: mockCustomer,
		onStatusChange: vi.fn(),
		onViewProfile: vi.fn(),
		onCall: vi.fn(),
		onWhatsApp: vi.fn(),
		showWhatsApp: true,
	};

	it("renders customer details correctly", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		expect(screen.getByText("Alice Smith")).toBeInTheDocument();
		expect(screen.getByText("5 Jobs • $1,000 total")).toBeInTheDocument();
		// "Lead" is the text for CONTACTED option, and also the displayed value if selected?
		// The select is a combobox, options have text. The visible value is determined by the browser based on selected option.
		// Testing library might not find "Lead" as visible text if it's just an option?
		// Actually, `screen.getByText("Lead")` finds the option element.
		// To check if it is selected, we check value of select.
		const select = screen.getByRole("combobox");
		expect(select).toHaveValue("CONTACTED");
	});

	it("renders status initials in avatar", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		expect(screen.getByText("AL")).toBeInTheDocument();
	});

	it("calls onStatusChange when status is changed", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		const select = screen.getByRole("combobox");
		fireEvent.change(select, { target: { value: "QUOTED" } });
		expect(mockProps.onStatusChange).toHaveBeenCalledWith(1, "QUOTED");
	});

	it("calls onViewProfile when profile button is clicked", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		const viewProfileButton = screen.getByText("View Profile").closest("button");
		fireEvent.click(viewProfileButton);
		expect(mockProps.onViewProfile).toHaveBeenCalledWith(1);
	});

	it("calls onCall when call button is clicked", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		const callButton = screen.getByText("Call").closest("button");
		fireEvent.click(callButton);
		expect(mockProps.onCall).toHaveBeenCalledWith("1234567890");
	});

	it("calls onWhatsApp when whatsapp button is clicked", () => {
		render(<PipelineCustomerCard {...mockProps} />);
		const whatsappButton = screen.getByTitle("WhatsApp");
		fireEvent.click(whatsappButton);
		expect(mockProps.onWhatsApp).toHaveBeenCalledWith("1234567890");
	});

	it("does not render whatsapp button if showWhatsApp is false", () => {
		render(<PipelineCustomerCard {...mockProps} showWhatsApp={false} />);
		const whatsappButton = screen.queryByTitle("WhatsApp");
		expect(whatsappButton).not.toBeInTheDocument();
	});

	it("disables call button if no phone", () => {
		const noPhoneCustomer = { ...mockCustomer, phone: null };
		render(<PipelineCustomerCard {...mockProps} customer={noPhoneCustomer} />);
		const callButton = screen.getByText("Call").closest("button");
		expect(callButton).toBeDisabled();
	});
});

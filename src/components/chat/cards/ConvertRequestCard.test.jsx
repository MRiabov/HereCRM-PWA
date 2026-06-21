import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ConvertRequestCard from "./ConvertRequestCard";
import { api } from "../../../services/api";

// Mock dependencies
vi.mock("../../../services/api", () => ({
	api: {
		listEmployees: vi.fn(),
	},
}));

describe("ConvertRequestCard", () => {
	const mockOnExecute = vi.fn();
	const mockData = {
		query: "Need a new AC installed",
		action: "schedule", // initial default
	};

	beforeEach(() => {
		vi.clearAllMocks();
		api.listEmployees.mockResolvedValue([
			{ id: 1, name: "Alice" },
			{ id: 2, name: "Bob" },
		]);
	});

	it("renders request summary", async () => {
		render(
			<ConvertRequestCard
				tool="ConvertRequestTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText('"Need a new AC installed"')).toBeInTheDocument();
		expect(screen.getByText("Convert Request")).toBeInTheDocument();
	});

	it("fetches and displays employees", async () => {
		render(
			<ConvertRequestCard
				tool="ConvertRequestTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		await waitFor(() => {
			expect(screen.getByText("Alice")).toBeInTheDocument();
			expect(screen.getByText("Bob")).toBeInTheDocument();
		});
	});

	it("toggles between Quote and Job modes", async () => {
		render(
			<ConvertRequestCard
				tool="ConvertRequestTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		// Initially "JOB" should be active because mockData.action is "schedule"
		const quoteBtn = screen.getByText("QUOTE").closest("button");
		const jobBtn = screen.getByText("JOB").closest("button");

		// Check classes to see which is active (white background usually means active in this component)
		// Or check for bg-white class
		expect(jobBtn).toHaveClass("bg-white");
		expect(quoteBtn).not.toHaveClass("bg-white");

		fireEvent.click(quoteBtn);

		expect(quoteBtn).toHaveClass("bg-white");
		expect(jobBtn).not.toHaveClass("bg-white");
	});

	it("updates assigned employee and price", async () => {
		render(
			<ConvertRequestCard
				tool="ConvertRequestTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		await waitFor(() => {
			expect(screen.getByText("Alice")).toBeInTheDocument();
		});

		// Select employee
		fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
		expect(screen.getByRole("combobox")).toHaveValue("1");

		// Enter price
		const priceInput = screen.getByPlaceholderText("0.00");
		fireEvent.change(priceInput, { target: { value: "150.50" } });
		expect(priceInput).toHaveValue(150.50);
	});

	it("executes tool with correct payload", async () => {
		render(
			<ConvertRequestCard
				tool="ConvertRequestTool"
				data={mockData}
				onExecute={mockOnExecute}
			/>,
		);

		await waitFor(() => {
			expect(screen.getByText("Alice")).toBeInTheDocument();
		});

		// Select employee
		fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } }); // Bob

		// Enter price
		const priceInput = screen.getByPlaceholderText("0.00");
		fireEvent.change(priceInput, { target: { value: "200" } });

		// Click confirm
		const confirmBtn = screen.getByText("CONFIRM CONVERSION").closest("button");
		fireEvent.click(confirmBtn);

		expect(mockOnExecute).toHaveBeenCalledWith("ConvertRequestTool", {
			...mockData,
			action: "schedule", // Default was schedule, we didn't toggle it
			assigned_to: 2,
			price: 200,
		});
	});

    it("renders executed state correctly", () => {
        render(
            <ConvertRequestCard
                tool="ConvertRequestTool"
                data={mockData}
                onExecute={mockOnExecute}
                isExecuted={true}
            />
        );

        expect(screen.getByText("Request Converted")).toBeInTheDocument();
        expect(screen.getByText("CONVERSION CONFIRMED")).toBeInTheDocument();

        const btn = screen.getByText("CONVERSION CONFIRMED").closest("button");
        expect(btn).toBeDisabled();
    });
});

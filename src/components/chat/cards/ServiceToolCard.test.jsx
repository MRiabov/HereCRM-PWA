import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ServiceToolCard from "./ServiceToolCard";

describe("ServiceToolCard", () => {
	const onExecute = vi.fn();

	beforeEach(() => {
		onExecute.mockClear();
	});

	it("renders AddServiceTool correctly", () => {
		render(<ServiceToolCard tool="AddServiceTool" data={{}} onExecute={onExecute} />);
		expect(
			screen.getByText("New Service", { selector: "span" }),
		).toBeInTheDocument();
		expect(
			screen.getByText("Name", { selector: "p" }),
		).toBeInTheDocument();
		expect(
			screen.getByText("Description", { selector: "p" }),
		).toBeInTheDocument();
	});

	it("renders EditServiceTool with unsupported message", () => {
		render(<ServiceToolCard tool="EditServiceTool" data={{}} onExecute={onExecute} />);
		expect(
			screen.getByText("This action is not currently supported by the API."),
		).toBeInTheDocument();
		expect(screen.queryByText("Create Service")).not.toBeInTheDocument();
	});

	it("renders DeleteServiceTool with unsupported message", () => {
		render(
			<ServiceToolCard tool="DeleteServiceTool" data={{}} onExecute={onExecute} />,
		);
		expect(
			screen.getByText("This action is not currently supported by the API."),
		).toBeInTheDocument();
	});

	it("handles AddServiceTool input changes", () => {
		render(<ServiceToolCard tool="AddServiceTool" data={{}} onExecute={onExecute} />);

		// EditableField is initially a div, click to make it an input
		const nameField = screen.getByText("Service Name");
		fireEvent.click(nameField);
		const nameInput = screen.getByPlaceholderText("Service Name");
		fireEvent.change(nameInput, { target: { value: "New Service Input" } });
		fireEvent.blur(nameInput);
		expect(screen.getByText("New Service Input")).toBeInTheDocument();

		const descField = screen.getByText("Service Description");
		fireEvent.click(descField);
		const descInput = screen.getByPlaceholderText("Service Description");
		fireEvent.change(descInput, { target: { value: "New Description" } });
		fireEvent.blur(descInput);
		expect(screen.getByText("New Description")).toBeInTheDocument();
	});

	it("executes AddServiceTool with correct data", async () => {
		render(<ServiceToolCard tool="AddServiceTool" data={{}} onExecute={onExecute} />);

		// Name
		fireEvent.click(screen.getByText("Service Name"));
		fireEvent.change(screen.getByPlaceholderText("Service Name"), {
			target: { value: "Test Service" },
		});
		fireEvent.blur(screen.getByPlaceholderText("Service Name"));

		// Description
		fireEvent.click(screen.getByText("Service Description"));
		fireEvent.change(screen.getByPlaceholderText("Service Description"), {
			target: { value: "Test Description" },
		});
		fireEvent.blur(screen.getByPlaceholderText("Service Description"));

		fireEvent.click(screen.getByText("Create Service"));

		await waitFor(() => {
			expect(onExecute).toHaveBeenCalledWith("AddServiceTool", {
				name: "Test Service",
				description: "Test Description",
				default_price: 0,
				estimated_duration: 60,
			});
		});
	});

	it("disables Create button when name is empty", () => {
		render(<ServiceToolCard tool="AddServiceTool" data={{}} onExecute={onExecute} />);
		const button = screen.getByText("Create Service").closest("button");
		expect(button).toBeDisabled();

		fireEvent.click(screen.getByText("Service Name"));
		fireEvent.change(screen.getByPlaceholderText("Service Name"), {
			target: { value: "Valid Name" },
		});
		fireEvent.blur(screen.getByPlaceholderText("Service Name"));
		expect(button).not.toBeDisabled();
	});
});

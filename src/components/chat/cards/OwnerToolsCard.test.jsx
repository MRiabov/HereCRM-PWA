import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import OwnerToolsCard from "./OwnerToolsCard";

describe("OwnerToolsCard", () => {
	it("renders UpdateSettingsTool correctly", () => {
		render(<OwnerToolsCard tool="UpdateSettingsTool" data={{}} onExecute={vi.fn()} />);
		expect(screen.getByText("Update Settings")).toBeInTheDocument();
		expect(screen.getByText("Execute to update business settings.")).toBeInTheDocument();
		expect(screen.getByText("Execute Update Settings")).toBeInTheDocument();
	});

	it("renders ManageEmployeesTool correctly", () => {
		render(<OwnerToolsCard tool="ManageEmployeesTool" data={{}} onExecute={vi.fn()} />);
		expect(screen.getByText("Manage Employees")).toBeInTheDocument();
		expect(screen.getByText("Manage business employees.")).toBeInTheDocument();
	});

	it("calls onExecute with tool and data", () => {
		const onExecute = vi.fn();
		const data = { test: "data" };
		render(<OwnerToolsCard tool="AddServiceTool" data={data} onExecute={onExecute} />);

		fireEvent.click(screen.getByText("Execute Add Service"));
		expect(onExecute).toHaveBeenCalledWith("AddServiceTool", data);
	});

	it("disables button when isExecuted is true", () => {
		render(<OwnerToolsCard tool="AddServiceTool" data={{}} onExecute={vi.fn()} isExecuted={true} />);
		const button = screen.getByText("Execute Add Service").closest("button");
		expect(button).toBeDisabled();
	});

	it("displays data correctly when provided", () => {
		const data = { prop1: "value1" };
		render(<OwnerToolsCard tool="AddServiceTool" data={data} onExecute={vi.fn()} />);
		expect(screen.getByText(/"prop1":\s*"value1"/)).toBeInTheDocument();
	});
});

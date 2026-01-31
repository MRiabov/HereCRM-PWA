import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import LeaveBusinessCard from "./LeaveBusinessCard";

describe("LeaveBusinessCard", () => {
	it("renders confirmation state correctly", () => {
		const onExecute = vi.fn();
		render(
			<LeaveBusinessCard
				tool="LeaveBusinessTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		expect(screen.getByText("Leave Business")).toBeInTheDocument();
		// Match part of the text to avoid issues with line breaks/whitespace
		expect(
			screen.getByText(/Are you sure you want to leave this business\?/i),
		).toBeInTheDocument();
		expect(screen.getByText(/You will lose access to all data/i)).toBeInTheDocument();
		expect(screen.getByText("Yes, Leave")).toBeInTheDocument();

		fireEvent.click(screen.getByText("Yes, Leave"));
		expect(onExecute).toHaveBeenCalledWith("LeaveBusinessTool", {
			confirmed: true,
		});
	});

	it("renders executed state correctly", () => {
		render(
			<LeaveBusinessCard
				tool="LeaveBusinessTool"
				data={{}}
				onExecute={vi.fn()}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Request Sent")).toBeInTheDocument();
		expect(
			screen.getByText(/You have requested to leave/i),
		).toBeInTheDocument();
		expect(screen.queryByText("Yes, Leave")).not.toBeInTheDocument();
	});
});

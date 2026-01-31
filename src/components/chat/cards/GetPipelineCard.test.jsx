import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import GetPipelineCard from "./GetPipelineCard";

describe("GetPipelineCard", () => {
	it("renders proposal state correctly", () => {
		const onExecute = vi.fn();
		render(
			<GetPipelineCard tool="GetPipelineTool" data={{}} onExecute={onExecute} />,
		);

		expect(screen.getByText("Pipeline Overview")).toBeInTheDocument();
		expect(screen.getByText("View Pipeline")).toBeInTheDocument();

		fireEvent.click(screen.getByText("View Pipeline"));
		expect(onExecute).toHaveBeenCalledWith("GetPipelineTool", {});
	});

	it("renders pipeline stats correctly", () => {
		const mockData = {
			pipeline_breakdown: {
				NEW_LEAD: { count: 5, value: 5000 },
				QUOTED: { count: 2, value: 2000 },
			},
		};
		render(
			<GetPipelineCard
				tool="GetPipelineTool"
				data={mockData}
				onExecute={vi.fn()}
			/>,
		);

		expect(screen.getByText("Pipeline Stats")).toBeInTheDocument();
		expect(screen.getByText("NEW LEAD")).toBeInTheDocument();
		expect(screen.getByText("5 leads • $5,000")).toBeInTheDocument();
		expect(screen.getByText("QUOTED")).toBeInTheDocument();
		expect(screen.getByText("2 leads • $2,000")).toBeInTheDocument();
		expect(screen.getByText("Total: $7,000")).toBeInTheDocument();
	});

	it("renders empty stats message", () => {
		const mockData = {
			pipeline_breakdown: {},
		};
		render(
			<GetPipelineCard
				tool="GetPipelineTool"
				data={mockData}
				onExecute={vi.fn()}
			/>,
		);

		expect(screen.getByText("No pipeline data available.")).toBeInTheDocument();
	});
});

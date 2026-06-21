import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import JobCard from "./JobCard";

// Mock JobTimer
vi.mock("./JobTimer", () => ({
	default: () => <div data-testid="job-timer">Timer</div>,
}));

describe("JobCard", () => {
	const mockJob = {
		id: "job1",
		description: "Test Job",
		status: "PENDING",
		scheduled_at: "2023-10-27T10:00:00",
		customer: { name: "Test Customer" },
		location: "Test Location",
		employee: { name: "Test Employee" },
	};

	it("renders job details correctly", () => {
		render(<JobCard job={mockJob} />);
		expect(screen.getByText("Test Job")).toBeInTheDocument();
		expect(screen.getByText("Test Customer")).toBeInTheDocument();
		expect(screen.getByText("Test Location")).toBeInTheDocument();
		expect(screen.getByText("10:00")).toBeInTheDocument();
		expect(screen.getByText("AM")).toBeInTheDocument();
	});

	it("calls onStart when Start Job button is clicked", () => {
		const handleStart = vi.fn();
		render(<JobCard job={mockJob} onStart={handleStart} />);
		fireEvent.click(screen.getByText("Start Job"));
		expect(handleStart).toHaveBeenCalledWith("job1");
	});

	it("renders active state correctly", () => {
		const activeJob = { ...mockJob, status: "IN_PROGRESS" };
		render(<JobCard job={activeJob} />);
		expect(screen.getByText("In Progress")).toBeInTheDocument();
		expect(screen.getByTestId("job-timer")).toBeInTheDocument();
		expect(screen.getByText("Finish Job")).toBeInTheDocument();
		expect(screen.getByText("Pause")).toBeInTheDocument();
	});

	it("renders paused state correctly", () => {
		const pausedJob = { ...mockJob, status: "PAUSED" };
		render(<JobCard job={pausedJob} />);
		expect(screen.getByText("Paused (On Break)")).toBeInTheDocument();
		expect(screen.getByText("Continue")).toBeInTheDocument();
	});

	it("renders completed state correctly", () => {
		const completedJob = { ...mockJob, status: "COMPLETED" };
		render(<JobCard job={completedJob} />);
		// Completed state has opacity class on wrapper, but we check for specific icon/visuals
		expect(screen.getByText("check")).toBeInTheDocument();
	});

	it("calls onEdit when card is clicked", () => {
		const handleEdit = vi.fn();
		render(<JobCard job={mockJob} onEdit={handleEdit} />);
		// Click on the main card div
		const card = screen.getByRole("button", {
			name: `View details for ${mockJob.description}`,
		});
		fireEvent.click(card);
		expect(handleEdit).toHaveBeenCalledWith(mockJob);
	});
});

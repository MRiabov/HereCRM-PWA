import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ScheduledJobCard from "./ScheduledJobCard";

// Mock JobTimer to avoid timer complexity in card tests
vi.mock("./JobTimer", () => ({
	default: ({ status }) => <div data-testid="job-timer">{status} Timer</div>,
}));

describe("ScheduledJobCard", () => {
	const mockJob = {
		id: "job-1",
		status: "PENDING",
		description: "Fix the sink",
		scheduled_at: "2023-10-27T14:30:00",
		customer: { name: "John Doe" },
		employee: { name: "Technician Tom" },
		location: "123 Main St",
		begun_at: null,
		total_actual_duration_seconds: 0,
	};

	it("renders basic job details", () => {
		render(
			<ScheduledJobCard
				job={mockJob}
				isSingleUserBusiness={false}
			/>,
		);

		expect(screen.getByText("Fix the sink")).toBeInTheDocument();
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText("Technician Tom")).toBeInTheDocument();
		expect(screen.getByText("123 Main St")).toBeInTheDocument();
		expect(screen.getByText("2:30")).toBeInTheDocument();
		expect(screen.getByText("PM")).toBeInTheDocument();
	});

	it("renders 'Start Job' button when pending", () => {
		const onStart = vi.fn();
		render(
			<ScheduledJobCard
				job={mockJob}
				onStart={onStart}
			/>,
		);

		const startButton = screen.getByText("Start Job");
		fireEvent.click(startButton);
		expect(onStart).toHaveBeenCalledWith("job-1");
	});

	it("renders In Progress state correctly", () => {
		const inProgressJob = { ...mockJob, status: "IN_PROGRESS" };
		const onComplete = vi.fn();
		const onPause = vi.fn();

		render(
			<ScheduledJobCard
				job={inProgressJob}
				onComplete={onComplete}
				onPause={onPause}
			/>,
		);

		expect(screen.getByText("In Progress")).toBeInTheDocument();
		expect(screen.getByTestId("job-timer")).toBeInTheDocument();

		fireEvent.click(screen.getByText("Finish Job"));
		expect(onComplete).toHaveBeenCalledWith("job-1");

		fireEvent.click(screen.getByText("Pause"));
		expect(onPause).toHaveBeenCalledWith("job-1");
	});

	it("renders Paused state correctly", () => {
		const pausedJob = { ...mockJob, status: "PAUSED" };
		const onStart = vi.fn();

		render(
			<ScheduledJobCard
				job={pausedJob}
				onStart={onStart}
			/>,
		);

		expect(screen.getByText("Paused (On Break)")).toBeInTheDocument();

		fireEvent.click(screen.getByText("Continue"));
		expect(onStart).toHaveBeenCalledWith("job-1");
	});

	it("renders distance info banner if provided", () => {
		const onGetDirections = vi.fn();
		render(
			<ScheduledJobCard
				job={mockJob}
				distanceInfo="5.2"
				onGetDirections={onGetDirections}
			/>,
		);

		expect(screen.getByText(/5.2 mi travel/)).toBeInTheDocument();

		// Find the banner by text or class is tricky, but the text is inside the clickable div's child.
		// The click handler is on the parent div.
		// We can click the text to bubble up.
		fireEvent.click(screen.getByText(/Get Directions/));
		expect(onGetDirections).toHaveBeenCalled();
	});
});

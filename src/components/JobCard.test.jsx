import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import JobCard from "./JobCard";

// Mock dependencies
vi.mock("./JobTimer", () => ({
	default: ({ status }) => <div data-testid="job-timer">{status}</div>,
}));

vi.mock("@mui/icons-material", () => ({
	// Mock icons if needed, but JobCard uses span with class material-icons-round
}));

describe("JobCard", () => {
	const mockJob = {
		id: "job1",
		description: "Test Job",
		status: "PENDING",
		scheduled_at: "2023-10-10T10:00:00Z",
		location: "123 Test St",
		customer: { name: "Test Customer" },
		employee: { name: "Test Employee" },
	};

	const mockHandlers = {
		onStart: vi.fn(),
		onPause: vi.fn(),
		onComplete: vi.fn(),
		onEdit: vi.fn(),
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders job details correctly", () => {
		render(
			<JobCard
				job={mockJob}
				isSingleUserBusiness={false}
				{...mockHandlers}
			/>,
		);

		expect(screen.getByText("Test Job")).toBeInTheDocument();
		expect(screen.getByText("Test Customer")).toBeInTheDocument();
		expect(screen.getByText("Test Employee")).toBeInTheDocument();
		expect(screen.getByText("123 Test St")).toBeInTheDocument();
		expect(screen.getByText("Start Job")).toBeInTheDocument();
	});

	it("renders active state correctly", () => {
		const activeJob = { ...mockJob, status: "IN_PROGRESS" };
		render(
			<JobCard
				job={activeJob}
				isSingleUserBusiness={false}
				{...mockHandlers}
			/>,
		);

		expect(screen.getByText("In Progress")).toBeInTheDocument();
		expect(screen.getByText("Finish Job")).toBeInTheDocument();
		expect(screen.getByText("Pause")).toBeInTheDocument();
		expect(screen.queryByText("Start Job")).not.toBeInTheDocument();
	});

	it("calls handlers correctly", () => {
		render(
			<JobCard
				job={mockJob}
				isSingleUserBusiness={false}
				{...mockHandlers}
			/>,
		);

		fireEvent.click(screen.getByText("Start Job"));
		expect(mockHandlers.onStart).toHaveBeenCalledWith("job1");

		const editButton = screen.getByText("edit").closest("button");
		fireEvent.click(editButton);
		expect(mockHandlers.onEdit).toHaveBeenCalledWith("job1");
	});

	it("does not trigger edit when pressing enter on a child button", () => {
		render(
			<JobCard
				job={mockJob}
				isSingleUserBusiness={false}
				{...mockHandlers}
			/>,
		);

		const startButton = screen.getByText("Start Job");
		fireEvent.keyDown(startButton, { key: "Enter", code: "Enter", bubbles: true });

		expect(mockHandlers.onEdit).not.toHaveBeenCalled();
	});
});

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import JobCard from "./JobCard";
import { MemoryRouter } from "react-router-dom";

// Mock JobTimer
vi.mock("./JobTimer", () => ({
	default: ({ status }) => <div>JobTimer Mock: {status}</div>,
}));

// Mock DistanceInfo
vi.mock("./DistanceInfo", () => ({
	default: ({ distance }) => <div>DistanceInfo Mock: {distance}</div>,
}));

describe("JobCard", () => {
	const mockJob = {
		id: "1",
		status: "PENDING",
		description: "Fix sink",
		scheduled_at: "2023-10-01T10:00:00Z",
		customer: { name: "John Doe" },
		location: "123 Main St",
	};

	const mockProps = {
		job: mockJob,
		prevJob: null,
		distance: null,
		unit: "mi",
		isSingleUserBusiness: false,
		onStart: vi.fn(),
		onComplete: vi.fn(),
		onPause: vi.fn(),
	};

	it("renders job details correctly", () => {
		render(
			<MemoryRouter>
				<JobCard {...mockProps} />
			</MemoryRouter>,
		);

		expect(screen.getByText("Fix sink")).toBeInTheDocument();
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText("123 Main St")).toBeInTheDocument();
	});

	it("shows 'Start Job' button when pending", () => {
		render(
			<MemoryRouter>
				<JobCard {...mockProps} />
			</MemoryRouter>,
		);

		expect(screen.getByText("Start Job")).toBeInTheDocument();
	});

	it("calls onStart when 'Start Job' is clicked", () => {
		render(
			<MemoryRouter>
				<JobCard {...mockProps} />
			</MemoryRouter>,
		);

		const startButton = screen.getByText("Start Job");
		fireEvent.click(startButton);

		expect(mockProps.onStart).toHaveBeenCalledWith("1");
	});

	it("renders DistanceInfo when distance is provided", () => {
		const propsWithDistance = {
			...mockProps,
			distance: "5.2",
			prevJob: { id: "0", location: "Start" },
		};

		render(
			<MemoryRouter>
				<JobCard {...propsWithDistance} />
			</MemoryRouter>,
		);

		expect(screen.getByText("DistanceInfo Mock: 5.2")).toBeInTheDocument();
	});
});

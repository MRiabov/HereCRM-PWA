import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import UnscheduledJobs from "../components/UnscheduledJobs";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
	const actual = await vi.importActual("react-router-dom");
	return {
		...actual,
		useNavigate: () => mockNavigate,
	};
});

vi.mock("../context/ToastContext", () => ({
	useToast: () => ({ showToast: vi.fn() }),
}));

vi.mock("../components/QuickScheduleBottomSheet", () => ({
	default: ({ job, onClose }) => (
		<div data-testid="bottom-sheet">
			Bottom Sheet for {job.description}
			<button onClick={onClose}>Close</button>
		</div>
	),
}));

const mockJobs = [
	{
		id: 1,
		description: "Backlog Job 1",
		status: "pending",
		estimated_duration: 60,
		customer: { name: "Test Customer" },
		location: "Cork, Ireland",
	},
];

describe("UnscheduledJobs Component", () => {
	it("renders null when no jobs", () => {
		const { container } = render(
			<MemoryRouter>
				<UnscheduledJobs jobs={[]} />
			</MemoryRouter>,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders error message when error prop is provided", () => {
		render(
			<MemoryRouter>
				<UnscheduledJobs jobs={[]} error="Failed to fetch" />
			</MemoryRouter>,
		);
		expect(screen.getByText("Failed to fetch")).toBeInTheDocument();
		expect(screen.getByText("Unscheduled Jobs")).toBeInTheDocument();
	});

	it("renders job cards correctly", () => {
		render(
			<MemoryRouter>
				<UnscheduledJobs jobs={mockJobs} />
			</MemoryRouter>,
		);

		expect(screen.getByText("Backlog Job 1")).toBeInTheDocument();
		expect(screen.getByText("Test Customer")).toBeInTheDocument();
		expect(screen.getByText("Cork, Ireland")).toBeInTheDocument();
		expect(screen.getByText("60m")).toBeInTheDocument();
		expect(screen.getByText("1")).toBeInTheDocument();
	});

	it("opens bottom sheet when clicked", () => {
		render(
			<MemoryRouter>
				<UnscheduledJobs jobs={mockJobs} />
			</MemoryRouter>,
		);

		const cardTitle = screen.getByText("Backlog Job 1");
		fireEvent.click(cardTitle);

		expect(screen.getByTestId("bottom-sheet")).toBeInTheDocument();
		expect(screen.getByText("Bottom Sheet for Backlog Job 1")).toBeInTheDocument();
	});
});

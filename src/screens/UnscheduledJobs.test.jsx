import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import UnscheduledJobs from "../components/UnscheduledJobs";
import { ToastProvider } from "../context/ToastContext";

const mockNavigate = vi.fn();

vi.mock("../context/ToastContext", async (importOriginal) => {
	const actual = await importOriginal();
	return {
		...actual,
		useToast: () => ({ showToast: vi.fn() }),
	};
});

vi.mock("../context/SettingsContext", async (importOriginal) => {
	const actual = await importOriginal();
	return {
		...actual,
		useSettings: () => ({ settings: { business_hours: { start: "09:00", end: "17:00" } } }),
	};
});
vi.mock("react-router-dom", async () => {
	const actual = await vi.importActual("react-router-dom");
	return {
		...actual,
		useNavigate: () => mockNavigate,
	};
});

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
		expect(screen.getByText("1")).toBeInTheDocument(); // Count badge
	});

	it("opens QuickScheduleBottomSheet when clicked", () => {
		render(
			<MemoryRouter>
				<UnscheduledJobs jobs={mockJobs} />
			</MemoryRouter>,
		);

		const card = screen.getAllByText("Backlog Job 1")[0].closest("div").parentElement;
		fireEvent.click(card);

		// Assert that the QuickScheduleBottomSheet is rendered
		expect(screen.getAllByText("Backlog Job 1")).toHaveLength(2); // One in list, one in sheet
		expect(screen.getByText("Confirm Schedule")).toBeInTheDocument();
	});

	it("opens QuickScheduleBottomSheet when Schedule Job button is clicked", () => {
		render(
			<MemoryRouter>
				<UnscheduledJobs jobs={mockJobs} />
			</MemoryRouter>,
		);

		const btn = screen.getAllByText("Schedule Job")[0];
		fireEvent.click(btn);

		expect(screen.getAllByText("Backlog Job 1")).toHaveLength(2); // One in list, one in sheet
		expect(screen.getByText("Confirm Schedule")).toBeInTheDocument();
	});
});

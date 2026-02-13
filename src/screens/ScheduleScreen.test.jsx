import React from "react";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ScheduleScreen from "./ScheduleScreen";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import { ToastProvider } from "../context/ToastContext";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		listEmployees: vi.fn(),
		listJobs: vi.fn(),
		updateJob: vi.fn(),
	},
}));

const mockUseUser = vi.fn();
vi.mock("@clerk/clerk-react", () => ({
	useUser: () => mockUseUser(),
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

// Mock Material Icons since they might not be available in test environment
vi.mock("@mui/icons-material", () => ({
	CalendarToday: () => <div data-testid="calendar-icon" />,
	ChevronLeft: () => <div data-testid="prev-icon" />,
	ChevronRight: () => <div data-testid="next-icon" />,
	LocationOn: () => <div data-testid="location-icon" />,
	PlayArrow: () => <div data-testid="play-icon" />,
	Edit: () => <div data-testid="edit-icon" />,
	Check: () => <div data-testid="check-icon" />,
}));

const renderWithRouter = (initialEntries = ["/schedule"]) => {
	return render(
		<ToastProvider>
			<MemoryRouter initialEntries={initialEntries}>
				<ScheduleScreen />
			</MemoryRouter>
		</ToastProvider>,
	);
};

describe("ScheduleScreen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		// Default mock for a technician
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "technician",
				},
			},
		});
		useSettings.mockReturnValue({
			employees: [],
			isSingleUserBusiness: false,
			settings: { workflow_distance_unit: "mi" },
		});
		api.listJobs.mockResolvedValue([{ jobs: [] }]);
	});

	it("renders correctly for a technician (no employee filter)", async () => {
		renderWithRouter();
		expect(screen.getByText("Schedule")).toBeInTheDocument();
		expect(screen.queryByRole("combobox")).not.toBeInTheDocument();

		await waitFor(() => {
			expect(api.listJobs).toHaveBeenCalled();
		});
	});

	it("displays loading skeletons while fetching data", async () => {
		let resolveJobs;
		const jobsPromise = new Promise((resolve) => {
			resolveJobs = resolve;
		});
		api.listJobs.mockReturnValue(jobsPromise);

		renderWithRouter();

		// Check for skeletons (Skeleton component has role="status" and aria-label="Loading...")
		const skeletons = screen.getAllByRole("status", { name: /loading/i });
		expect(skeletons.length).toBeGreaterThan(0);

		// Resolve
		await act(async () => {
			resolveJobs([{ jobs: [] }]);
		});

		await waitFor(() => {
			expect(screen.queryByRole("status")).not.toBeInTheDocument();
		});
	});

	it("renders employee filter for owner with multiple employees", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "owner",
				},
			},
		});
		const mockEmployees = [
			{ id: "1", name: "John Doe" },
			{ id: "2", name: "Jane Smith" },
		];
		useSettings.mockReturnValue({
			employees: mockEmployees,
			isSingleUserBusiness: false,
			settings: { workflow_distance_unit: "mi" },
		});

		renderWithRouter();

		const select = screen.getByRole("combobox");
		expect(select).toBeInTheDocument();
		expect(screen.getByText("All Team")).toBeInTheDocument();
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText("Jane Smith")).toBeInTheDocument();
	});

	it("does NOT render employee filter for owner with only one employee", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "owner",
				},
			},
		});
		useSettings.mockReturnValue({
			employees: [{ id: "1", name: "Only Me" }],
			isSingleUserBusiness: true,
			settings: { workflow_distance_unit: "mi" },
		});

		renderWithRouter();

		expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
	});

	it('handles "No jobs found" state correctly', async () => {
		useSettings.mockReturnValue({
			employees: [],
			isSingleUserBusiness: true,
			settings: { workflow_distance_unit: "mi" },
		});
		api.listJobs.mockResolvedValue([{ jobs: [] }]);
		renderWithRouter();

		await waitFor(() => {
			expect(screen.getByText("Schedule is clear")).toBeInTheDocument();
		});

		// Verify EmptyState component structure (it has an icon)
		// Since we can't easily check for the component itself in integration test,
		// we check for the text which we already did.
	});

	it("renders a list of jobs", async () => {
		const mockJobs = [
			{
				id: "job1",
				description: "Fix the sink",
				status: "PENDING",
				scheduled_at: "2026-01-26T10:00:00Z",
				location: "123 Fake St",
				employee: { name: "John" },
			},
			{
				id: "job2",
				description: "Paint the wall",
				status: "IN_PROGRESS",
				scheduled_at: "2026-01-26T14:00:00Z",
				location: "456 Real Ave",
				employee: { name: "Jane" },
			},
		];
		api.listJobs.mockResolvedValue([{ jobs: mockJobs }]);

		renderWithRouter();

		await waitFor(() => {
			expect(screen.getByText("Fix the sink")).toBeInTheDocument();
			expect(screen.getByText("Paint the wall")).toBeInTheDocument();
		});

		expect(screen.getByText("In Progress")).toBeInTheDocument();
		expect(screen.getByText("Start Job")).toBeInTheDocument();
		expect(screen.getByText("Finish Job")).toBeInTheDocument();
		expect(screen.getByText("Pause")).toBeInTheDocument();
	});

	it("handles starting a job", async () => {
		const mockJobs = [
			{
				id: "job1",
				description: "Pending Job",
				status: "PENDING",
				scheduled_at: new Date().toISOString(),
			},
		];
		api.listJobs.mockResolvedValue([{ jobs: mockJobs }]);
		api.updateJob.mockResolvedValue({
			status: "IN_PROGRESS",
			begun_at: new Date().toISOString(),
		});

		renderWithRouter();

		await waitFor(() => {
			expect(screen.getByText("Pending Job")).toBeInTheDocument();
		});

		const startBtn = screen.getByText("Start Job");
		fireEvent.click(startBtn);

		await waitFor(() => {
			expect(api.updateJob).toHaveBeenCalledWith("job1", {
				status: "IN_PROGRESS",
			});
			// Should NOT call listJobs again (optimized)
			expect(api.listJobs).toHaveBeenCalledTimes(1);
		});
	});

	it("navigates through days using the calendar strip", async () => {
		renderWithRouter();

		const dayNumbers = await screen.findAllByText(/^\d+$/);

		// Find a day that isn't today (today is selected by default)
		const today = new Date().getDate().toString();
		const otherDay = dayNumbers.find((dn) => dn.textContent !== today);

		if (otherDay) {
			fireEvent.click(otherDay);
			await waitFor(() => {
				expect(api.listJobs).toHaveBeenCalledTimes(2);
			});
		}
	});

	it("navigates through weeks using next/prev buttons", async () => {
		renderWithRouter();

		const buttons = screen.getAllByRole("button");
		const nextBtn = buttons.find(
			(btn) =>
				btn.querySelector(".material-icons-round")?.textContent ===
				"chevron_right",
		);

		fireEvent.click(nextBtn);

		const header = screen.getByRole("heading", { level: 2 });
		expect(header).toBeInTheDocument();
	});

	it("fetches and renders unscheduled jobs for owner", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "owner",
				},
			},
		});

		const mockUnscheduledJobs = [
			{
				id: "un1",
				description: "Unscheduled Backlog Job",
				status: "PENDING",
				customer: { name: "Backlog Customer" },
			},
		];

		// Mock listJobs to return different results based on arguments
		api.listJobs.mockImplementation((params) => {
			if (params?.unscheduled) {
				return Promise.resolve([{ jobs: mockUnscheduledJobs }]);
			}
			return Promise.resolve([{ jobs: [] }]);
		});

		renderWithRouter();

		await waitFor(() => {
			expect(api.listJobs).toHaveBeenCalledWith(
				expect.objectContaining({ unscheduled: true }),
			);
		});

		expect(screen.getByText("Unscheduled Jobs")).toBeInTheDocument();
		expect(screen.getByText("Unscheduled Backlog Job")).toBeInTheDocument();
		expect(screen.getByText("Backlog Customer")).toBeInTheDocument();
	});

	it("does NOT fetch unscheduled jobs for technician", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "technician",
				},
			},
		});

		api.listJobs.mockResolvedValue([{ jobs: [] }]);

		renderWithRouter();

		await waitFor(() => {
			expect(api.listJobs).toHaveBeenCalled();
		});

		expect(api.listJobs).not.toHaveBeenCalledWith(
			expect.objectContaining({ unscheduled: true }),
		);
		expect(screen.queryByText("Unscheduled Jobs")).not.toBeInTheDocument();
	});

	it("handles unscheduled jobs fetch error gracefully", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "owner",
				},
			},
		});

		api.listJobs.mockImplementation((params) => {
			if (params?.unscheduled) {
				return Promise.reject(new Error("API Error"));
			}
			return Promise.resolve([{ jobs: [] }]);
		});

		renderWithRouter();

		await waitFor(() => {
			expect(
				screen.getByText("Failed to fetch backlog jobs"),
			).toBeInTheDocument();
		});
	});
});

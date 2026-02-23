import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ScheduleScreen from "./ScheduleScreen";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import { ToastProvider } from "../context/ToastContext";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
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

// Mock Material Icons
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
		<MemoryRouter initialEntries={initialEntries}>
			<ToastProvider>
				<ScheduleScreen />
			</ToastProvider>
		</MemoryRouter>,
	);
};

describe("ScheduleScreen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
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

	it("renders employee filter for owner with multiple employees", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "OWNER",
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

	it("does NOT render employee filter for owner with only one employee (single user business)", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "OWNER",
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
	});

	it("renders a list of jobs", async () => {
		const mockJobs = [
			{
				id: 1, // JobCard uses job.id, ensure it matches prop type if needed
				description: "Fix the sink",
				status: "PENDING",
				scheduled_at: "2026-01-26T10:00:00Z",
				location: "123 Fake St",
				employee: { name: "John" },
			},
			{
				id: 2,
				description: "Paint the wall",
				status: "IN_PROGRESS",
				scheduled_at: "2026-01-26T14:00:00Z",
				location: "456 Real Ave",
				employee: { name: "Jane" },
				begun_at: new Date().toISOString(),
				total_actual_duration_seconds: 0,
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

	it("fetches and renders unscheduled jobs for owner", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "OWNER",
				},
			},
		});

		// Setup mock for isManager logic which depends on useSettings?
		// No, ScheduleScreen checks userRole from user.publicMetadata.

		const mockUnscheduledJobs = [
			{
				id: "un1",
				description: "Unscheduled Backlog Job",
				status: "PENDING",
				customer: { name: "Backlog Customer" },
			},
		];

		// Mock listJobs to return different results based on arguments
		// The API calls are Promise.all([scheduled, unscheduled])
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
	});

	it("handles unscheduled jobs fetch error gracefully", async () => {
		mockUseUser.mockReturnValue({
			user: {
				publicMetadata: {
					role: "OWNER",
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

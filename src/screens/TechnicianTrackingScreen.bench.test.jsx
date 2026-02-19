import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import TechnicianTrackingScreen from "./TechnicianTrackingScreen";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import { useUser } from "@clerk/clerk-react";
import { Marker } from "react-leaflet";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		listJobs: vi.fn(),
	},
}));

vi.mock("../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

vi.mock("@clerk/clerk-react", () => ({
	useUser: vi.fn(),
}));

const navigateMock = vi.fn();
vi.mock("react-router-dom", () => ({
	useNavigate: () => navigateMock,
}));

// Mock react-leaflet
vi.mock("react-leaflet", () => {
	return {
		MapContainer: ({ children }) => <div>MapContainer {children}</div>,
		TileLayer: () => <div>TileLayer</div>,
		Marker: vi.fn(({ children }) => <div>MarkerMock {children}</div>),
		Popup: ({ children }) => <div>Popup {children}</div>,
		Polyline: () => <div>Polyline</div>,
		useMap: () => ({ fitBounds: vi.fn(), flyTo: vi.fn() }),
	};
});

// Mock L (Leaflet) global object for Icon creation
vi.mock("leaflet", () => {
	class Icon {
		constructor(options) {
			this.options = options;
		}
	}
	Icon.Default = {
		prototype: { _getIconUrl: vi.fn() },
		mergeOptions: vi.fn(),
	};

	return {
		default: {
			Icon: Icon,
			latLngBounds: vi.fn(),
		},
	};
});

describe("TechnicianTrackingScreen Performance", () => {
	beforeEach(() => {
		vi.clearAllMocks();

		useUser.mockReturnValue({
			user: { id: "user_1", publicMetadata: { role: "MANAGER" } },
			isLoaded: true,
			isSignedIn: true,
		});

		useSettings.mockReturnValue({
			employees: [
				{
					id: "user_1",
					name: "Me",
					current_latitude: 53.3,
					current_longitude: -6.2,
				},
			],
			isSingleUserBusiness: false,
			isAtLeastManager: true,
		});

		api.listJobs.mockResolvedValue([
			{
				jobs: [
					{
						id: 1,
						latitude: 53.35,
						longitude: -6.25,
						description: "Job 1",
						scheduled_at: new Date().toISOString(),
					},
				],
			},
		]);

		// Mock navigator.geolocation
		Object.defineProperty(global.navigator, "geolocation", {
			value: {
				watchPosition: vi.fn(),
				clearWatch: vi.fn(),
			},
			writable: true,
		});
	});

	it("passes new event handlers on every render", async () => {
		const { getByTitle } = render(<TechnicianTrackingScreen />);

		// Wait for jobs to load
		await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

		// Find the job marker render
		// Wait for markers to be rendered
		await waitFor(() => {
			const calls = Marker.mock.calls;
			const hasJobMarker = calls.some(
				(args) => args[0].eventHandlers && args[0].eventHandlers.click,
			);
			if (!hasJobMarker) throw new Error("No job marker found yet");
		});

		const calls = Marker.mock.calls;
		const initialJobMarkerCall = calls.find(
			(args) => args[0].eventHandlers && args[0].eventHandlers.click,
		);

		expect(initialJobMarkerCall).toBeDefined();
		const initialProps = initialJobMarkerCall[0];

		// Clear mock to isolate the next render
		Marker.mockClear();

		// Trigger re-render by toggling compass mode
		const compassBtn = getByTitle("Compass Mode (Twist Map)");
		fireEvent.click(compassBtn);

		// Find the job marker render again
		const nextCalls = Marker.mock.calls;
		const nextJobMarkerCall = nextCalls.find(
			(args) => args[0].eventHandlers && args[0].eventHandlers.click,
		);

		// With React.memo optimization, Marker should NOT be re-rendered for the job
		// because props (job, icon, onClick, onNavigate) are stable.
		if (nextJobMarkerCall) {
			const nextProps = nextJobMarkerCall[0];
			const isSameReference =
				initialProps.eventHandlers === nextProps.eventHandlers;
			console.log("Event Handlers same reference:", isSameReference);
			// If it did re-render, at least handlers should be stable (but it shouldn't re-render)
		} else {
			console.log("JobMarker did not re-render (Success!)");
		}

		expect(nextJobMarkerCall).toBeUndefined();
	});

	it("handles interactions correctly", async () => {
		const { getByText } = render(<TechnicianTrackingScreen />);
		await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

		// Wait for markers
		await waitFor(() => {
			const calls = Marker.mock.calls;
			const hasJobMarker = calls.some(
				(args) => args[0].eventHandlers && args[0].eventHandlers.click,
			);
			if (!hasJobMarker) throw new Error("No job marker");
		});

		const calls = Marker.mock.calls;
		const jobMarkerCall = calls.find(
			(args) => args[0].eventHandlers && args[0].eventHandlers.click,
		);
		const { eventHandlers } = jobMarkerCall[0];

		// Spy on console.log
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		eventHandlers.click();
		expect(logSpy).toHaveBeenCalledWith("Clicked job:", 1);
		logSpy.mockRestore();

		// Check navigation
		const viewDetailsBtn = getByText("View Details");
		fireEvent.click(viewDetailsBtn);

		expect(navigateMock).toHaveBeenCalledWith("/jobs/1");
	});

	it("prevents re-rendering of technician markers when unrelated state changes", async () => {
		// Override mock for this test to include a second technician
		useSettings.mockReturnValue({
			employees: [
				{
					id: "user_1",
					name: "Me",
					current_latitude: 53.3,
					current_longitude: -6.2,
				},
				{
					id: "tech_2",
					name: "Tech 2",
					role: "TECHNICIAN",
					current_latitude: 53.4,
					current_longitude: -6.3,
					location_updated_at: new Date().toISOString(),
				},
			],
			isSingleUserBusiness: false,
			isAtLeastManager: true,
			user: { id: "user_1" },
		});

		const { getByTitle } = render(<TechnicianTrackingScreen />);
		await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

		// Wait for markers
		await waitFor(() => {
			const calls = Marker.mock.calls;
			// Find Tech 2 marker
			const tech2Marker = calls.some((args) => {
				const pos = args[0].position;
				return Array.isArray(pos) && pos[0] === 53.4 && pos[1] === -6.3;
			});
			if (!tech2Marker) throw new Error("Tech 2 marker not found");
		});

		// Clear mock
		Marker.mockClear();

		// Trigger re-render by toggling compass mode
		const compassBtn = getByTitle("Compass Mode (Twist Map)");
		fireEvent.click(compassBtn);

		// Check if Marker was called again for Tech 2
		await waitFor(() => {
			// immediate
		});

		const nextTechMarkerCalls = Marker.mock.calls.filter((args) => {
			const pos = args[0].position;
			return Array.isArray(pos) && pos[0] === 53.4 && pos[1] === -6.3;
		});

		expect(nextTechMarkerCalls.length).toBe(0);
	});
});

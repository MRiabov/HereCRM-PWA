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
		useMap: () => global.mapMock,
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
		global.mapMock = { fitBounds: vi.fn(), flyTo: vi.fn() };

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

	it("avoids unnecessary map refitting on re-renders", async () => {
		const { getByTitle } = render(<TechnicianTrackingScreen />);
		await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

		// Wait for initial fitBounds (caused by locations update)
		await waitFor(() => {
			if (global.mapMock.fitBounds.mock.calls.length === 0) {
				throw new Error("fitBounds not called yet");
			}
		});

		const initialCalls = global.mapMock.fitBounds.mock.calls.length;
		console.log("Initial fitBounds calls:", initialCalls);

		// Trigger re-render by toggling compass mode
		const compassBtn = getByTitle("Compass Mode (Twist Map)");
		fireEvent.click(compassBtn);

		// With current unoptimized code, fitBounds IS called again because [...locations, currentLocation] is a new array.
		// We want to verify this baseline behavior (or failure of optimization).
		// Wait a tick
		await waitFor(() => {});

		const finalCalls = global.mapMock.fitBounds.mock.calls.length;
		console.log("Final fitBounds calls:", finalCalls);

		// OPTIMIZATION GOAL: finalCalls === initialCalls
		// CURRENT STATE: finalCalls > initialCalls

		// This assertion will FAIL if unoptimized.
		expect(finalCalls).toBe(initialCalls);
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
});

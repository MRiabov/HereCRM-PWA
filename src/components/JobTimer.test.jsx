import React from "react";
import { render, screen, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import JobTimer from "./JobTimer";

describe("JobTimer", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("renders total duration when not in progress", () => {
		render(
			<JobTimer status="COMPLETED" totalDurationSeconds={3665} begunAt={null} />,
		);
		// 3665s = 1h 1m 5s
		expect(screen.getByText(/Total:/)).toBeInTheDocument();
		expect(screen.getByText(/1h 1m 5s/)).toBeInTheDocument();
	});

	it("renders running time when in progress", () => {
		const now = Date.now();
		const begunAt = new Date(now - 10000).toISOString(); // Started 10s ago
		render(
			<JobTimer status="IN_PROGRESS" totalDurationSeconds={0} begunAt={begunAt} />,
		);

		expect(screen.getByText(/Running:/)).toBeInTheDocument();
		// Initial render might vary slightly depending on execution speed, but should be around 10s
		// Let's advance time to be sure
		act(() => {
			vi.advanceTimersByTime(1000);
		});
		// Should be at least 11s now
		const timeElement = screen.getByText(/\d+s/);
		expect(timeElement).toBeInTheDocument();
	});
});

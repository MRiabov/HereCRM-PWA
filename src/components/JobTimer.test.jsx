import React from "react";
import { render, screen, act } from "@testing-library/react";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import JobTimer from "./JobTimer";

describe("JobTimer", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("renders total duration correctly when not in progress", () => {
		render(
			<JobTimer
				begunAt={new Date().toISOString()}
				totalDurationSeconds={3665} // 1h 1m 5s
				status="COMPLETED"
			/>,
		);

        // Use regex to match partial text or text content across nodes
		expect(screen.getByText(/Total:/)).toBeInTheDocument();
		expect(screen.getByText(/1h 1m 5s/)).toBeInTheDocument();
	});

	it("renders initial running time correctly", () => {
		const now = new Date();
		const begunAt = new Date(now.getTime() - 10000); // 10 seconds ago
		const totalDurationSeconds = 0;

		render(
			<JobTimer
				begunAt={begunAt.toISOString()}
				totalDurationSeconds={totalDurationSeconds}
				status="IN_PROGRESS"
			/>,
		);

		expect(screen.getByText(/Running:/)).toBeInTheDocument();
		expect(screen.getByText(/10s/)).toBeInTheDocument();
	});

	it("updates time as intervals pass", () => {
		const now = new Date();
		const begunAt = now.toISOString();
		const totalDurationSeconds = 0;

		render(
			<JobTimer
				begunAt={begunAt}
				totalDurationSeconds={totalDurationSeconds}
				status="IN_PROGRESS"
			/>,
		);

		expect(screen.getByText(/0s/)).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(5000); // Advance 5 seconds
		});

		expect(screen.getByText(/5s/)).toBeInTheDocument();
	});
});

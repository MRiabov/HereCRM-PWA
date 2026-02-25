import React from "react";
import { render, screen, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeAll, afterAll } from "vitest";
import JobTimer from "./JobTimer";

describe("JobTimer", () => {
	beforeAll(() => {
		vi.useFakeTimers();
	});

	afterAll(() => {
		vi.useRealTimers();
	});

	it("renders correctly for IN_PROGRESS status", () => {
		const begunAt = new Date().toISOString();
		render(
			<JobTimer begunAt={begunAt} totalDurationSeconds={0} status="IN_PROGRESS" />,
		);
		expect(screen.getByText(/Running:/i)).toBeInTheDocument();
	});

	it("renders correctly for other statuses", () => {
		render(
			<JobTimer begunAt={null} totalDurationSeconds={3600} status="COMPLETED" />,
		);
		expect(screen.getByText(/Total:/i)).toBeInTheDocument();
		expect(screen.getByText(/1h 0m 0s/i)).toBeInTheDocument();
	});

	it("updates time when status is IN_PROGRESS", () => {
		const begunAt = new Date().toISOString();
		render(
			<JobTimer begunAt={begunAt} totalDurationSeconds={0} status="IN_PROGRESS" />,
		);

		act(() => {
			vi.advanceTimersByTime(5000);
		});

		expect(screen.getByText(/5s/i)).toBeInTheDocument();
	});
});

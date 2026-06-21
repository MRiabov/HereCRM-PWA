import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CalendarDays from "./CalendarDays";

describe("CalendarDays", () => {
	it("renders 5 days", () => {
		const viewDate = new Date("2023-10-01");
		const selectedDate = new Date("2023-10-01");
		const onSelectDate = vi.fn();

		render(
			<CalendarDays
				viewDate={viewDate}
				selectedDate={selectedDate}
				onSelectDate={onSelectDate}
			/>,
		);

		// October 1st is a Sunday in 2023
		expect(screen.getByText("Sun")).toBeInTheDocument();
		expect(screen.getByText("1")).toBeInTheDocument();
		expect(screen.getAllByRole("button")).toHaveLength(5);
	});

	it("calls onSelectDate when a day is clicked", () => {
		const viewDate = new Date("2023-10-01");
		const selectedDate = new Date("2023-10-01");
		const onSelectDate = vi.fn();

		render(
			<CalendarDays
				viewDate={viewDate}
				selectedDate={selectedDate}
				onSelectDate={onSelectDate}
			/>,
		);

		const dayButtons = screen.getAllByRole("button");
		fireEvent.click(dayButtons[1]); // Click on the second day

		expect(onSelectDate).toHaveBeenCalled();
	});

	it("highlights the selected date", () => {
		const viewDate = new Date("2023-10-01");
		const selectedDate = new Date("2023-10-01"); // First day
		const onSelectDate = vi.fn();

		render(
			<CalendarDays
				viewDate={viewDate}
				selectedDate={selectedDate}
				onSelectDate={onSelectDate}
			/>,
		);

		const dayButtons = screen.getAllByRole("button");
		// The active day has specific classes
		expect(dayButtons[0]).toHaveClass("bg-primary");
		expect(dayButtons[1]).toHaveClass("bg-white");
	});
});

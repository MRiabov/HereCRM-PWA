import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import DateSeparator from "./DateSeparator";

describe("DateSeparator", () => {
	it("renders the date label", () => {
		render(<DateSeparator date="Today" />);
		expect(screen.getByText("Today")).toBeInTheDocument();
	});
});

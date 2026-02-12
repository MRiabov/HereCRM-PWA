import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import JobCardSkeleton from "./JobCardSkeleton";

describe("JobCardSkeleton", () => {
	it("renders", () => {
		render(<JobCardSkeleton />);
		// We can check for role="status" which I added to the wrapper
		const skeleton = screen.getByRole("status", { name: "Loading job..." });
		expect(skeleton).toBeInTheDocument();
	});
});

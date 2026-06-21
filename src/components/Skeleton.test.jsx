import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Skeleton from "./Skeleton";

describe("Skeleton", () => {
	it("renders correctly", () => {
		render(<Skeleton />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toBeInTheDocument();
		expect(skeleton).toHaveClass("animate-pulse");
	});

	it("applies variant classes", () => {
		render(<Skeleton variant="circular" />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveClass("rounded-full");
	});

	it("applies custom className", () => {
		render(<Skeleton className="custom-class" />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveClass("custom-class");
	});

	it("applies style props", () => {
		render(<Skeleton width={100} height={50} />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveStyle({ width: "100px", height: "50px" });
	});
});

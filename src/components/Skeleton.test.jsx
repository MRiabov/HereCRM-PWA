import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Skeleton from "./Skeleton";

describe("Skeleton", () => {
	it("renders with default props", () => {
		render(<Skeleton />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toBeInTheDocument();
		expect(skeleton).toHaveClass("animate-pulse");
		expect(skeleton).toHaveClass("bg-gray-200");
	});

	it("renders circular variant", () => {
		render(<Skeleton variant="circular" />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveClass("rounded-full");
	});

	it("renders rectangular variant", () => {
		render(<Skeleton variant="rectangular" />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveClass("rounded-none");
	});

	it("applies custom width and height", () => {
		render(<Skeleton width={100} height={50} />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveStyle({ width: "100px", height: "50px" });
	});

	it("merges custom className", () => {
		render(<Skeleton className="custom-class" />);
		const skeleton = screen.getByRole("status");
		expect(skeleton).toHaveClass("custom-class");
	});
});

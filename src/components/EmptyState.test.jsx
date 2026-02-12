import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
	it("renders with default props", () => {
		render(<EmptyState />);
		expect(screen.getByText("No items found")).toBeInTheDocument();
		expect(screen.getByText("search")).toBeInTheDocument(); // icon text
	});

	it("renders custom title and description", () => {
		render(
			<EmptyState
				title="Nothing here"
				description="Try adjusting your filters"
				icon="filter_alt"
			/>,
		);
		expect(screen.getByText("Nothing here")).toBeInTheDocument();
		expect(screen.getByText("Try adjusting your filters")).toBeInTheDocument();
		expect(screen.getByText("filter_alt")).toBeInTheDocument();
	});

	it("renders action button and handles click", () => {
		const handleClick = vi.fn();
		const action = {
			label: "Create New",
			icon: "add",
			onClick: handleClick,
		};
		render(<EmptyState title="Empty" action={action} />);

		const button = screen.getByRole("button", { name: /Create New/i });
		expect(button).toBeInTheDocument();
		expect(screen.getByText("add")).toBeInTheDocument();

		fireEvent.click(button);
		expect(handleClick).toHaveBeenCalled();
	});
});

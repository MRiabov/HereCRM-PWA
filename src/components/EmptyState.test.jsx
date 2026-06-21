import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
	it("renders title and description", () => {
		render(
			<EmptyState
				title="No Items"
				description="There are no items to display."
			/>,
		);
		expect(screen.getByText("No Items")).toBeInTheDocument();
		expect(
			screen.getByText("There are no items to display."),
		).toBeInTheDocument();
	});

	it("renders default icon if none provided", () => {
		render(<EmptyState title="Empty" />);
		// "inbox" is the default icon text in the component
		expect(screen.getByText("inbox")).toBeInTheDocument();
	});

	it("renders custom icon", () => {
		render(<EmptyState title="Empty" icon="custom_icon" />);
		expect(screen.getByText("custom_icon")).toBeInTheDocument();
	});

	it("renders action button if provided", () => {
		render(
			<EmptyState
				title="Empty"
				action={<button>Add Item</button>}
			/>,
		);
		expect(screen.getByRole("button", { name: "Add Item" })).toBeInTheDocument();
	});
});

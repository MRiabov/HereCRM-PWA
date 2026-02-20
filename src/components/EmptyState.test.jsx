import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
	it("renders title correctly", () => {
		render(<EmptyState title="No Items Found" />);
		expect(screen.getByText("No Items Found")).toBeInTheDocument();
	});

	it("renders message when provided", () => {
		render(
			<EmptyState
				title="No Items"
				message="Try adjusting your search criteria"
			/>,
		);
		expect(
			screen.getByText("Try adjusting your search criteria"),
		).toBeInTheDocument();
	});

	it("renders default icon if none provided", () => {
		render(<EmptyState title="No Items" />);
		expect(screen.getByText("info")).toBeInTheDocument();
	});

	it("renders custom icon", () => {
		render(<EmptyState title="No Items" icon="search_off" />);
		expect(screen.getByText("search_off")).toBeInTheDocument();
	});

	it("renders action button when onAction and actionLabel are provided", () => {
		const handleAction = vi.fn();
		render(
			<EmptyState
				title="No Items"
				actionLabel="Create New"
				onAction={handleAction}
			/>,
		);

		const button = screen.getByRole("button", { name: /create new/i });
		expect(button).toBeInTheDocument();

		fireEvent.click(button);
		expect(handleAction).toHaveBeenCalledTimes(1);
	});

	it("does not render action button if onAction is missing", () => {
		render(<EmptyState title="No Items" actionLabel="Create New" />);
		expect(
			screen.queryByRole("button", { name: /create new/i }),
		).not.toBeInTheDocument();
	});

	it("does not render action button if actionLabel is missing", () => {
		const handleAction = vi.fn();
		render(<EmptyState title="No Items" onAction={handleAction} />);
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});
});

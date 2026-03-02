import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";
import AddJobCard from "./AddJobCard";

// Render counter
let renderCount = 0;

// Mock EditableField to count renders
vi.mock("../EditableField", () => ({
	default: ({
		value,
		onChange,
		type = "text",
		className = "",
		formatDisplay,
		...props
	}) => {
		renderCount++;
		return (
			<input
				data-testid="editable-field"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				{...props}
			/>
		);
	},
}));

// Mock AddressAutocomplete to avoid issues
vi.mock("../../AddressAutocomplete", () => ({
	default: ({ value, onChange, onSelect }) => (
		<input
			data-testid="address-autocomplete"
			value={value}
			onChange={(e) => onChange(e.target.value)}
			onBlur={() => onSelect({ formatted: value })}
		/>
	),
}));

describe("AddJobCard Performance", () => {
	const mockData = {
		customer_name: "John Doe",
		description: "Fix AC",
		location: "123 Main St",
		price: 150,
		line_items: [],
	};
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		renderCount = 0;
		vi.clearAllMocks();
	});

	it("measures renders when adding a line item", () => {
		const { rerender } = render(
			<AddJobCard data={mockData} onExecute={mockOnExecute} />,
		);

		// Reset count after initial mount
		renderCount = 0;

		// Since line_items is empty, we look for "Split into items"
		const splitButton = screen.getByText("+ Split into items");

		act(() => {
			fireEvent.click(splitButton);
		});

		console.log(`Renders after adding item: ${renderCount}`);
		// Ideally we only render 7 times total (4 static + 3 from the new line item)
		// previously we rendered much more if there were existing items or if we didn't memoize LineItemRow.
		// Let's actually verify it doesn't grow linearly with N.
		// Wait, the current test has 0 line items initially. If we add 1, render count is 7.
		// Let's test with 2 items and add a 3rd.
	});

	it("measures renders when adding a line item to an existing list", () => {
		const mockDataWithItems = {
			...mockData,
			line_items: [
				{ description: "Item 1", quantity: 1, unit_price: 10 },
				{ description: "Item 2", quantity: 2, unit_price: 20 },
			]
		};

		render(
			<AddJobCard data={mockDataWithItems} onExecute={mockOnExecute} />,
		);

		// Reset count after initial mount
		renderCount = 0;

		// "Add Item" button is shown when line items exist
		const addButton = screen.getByText("Add Item");

		act(() => {
			fireEvent.click(addButton);
		});

		console.log(`Renders after adding item to list: ${renderCount}`);

		// If unmemoized, it would render:
		// 4 base EditableFields + 3 for Item 1 + 3 for Item 2 + 3 for Item 3 = 13 renders
		// If memoized correctly:
		// 4 base EditableFields (because AddJobCard re-renders) + 0 for Item 1 + 0 for Item 2 + 3 for Item 3 = 7 renders
		expect(renderCount).toBeLessThan(13);
		expect(renderCount).toBe(7);
	});
});

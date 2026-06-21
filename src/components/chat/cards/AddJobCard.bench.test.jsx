import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";
import AddJobCard from "./AddJobCard";

// Render counter
let renderCount = 0;

// Mock EditableField to count renders
// We must export it wrapped in React.memo if we want to simulate the memoization correctly,
// because vitest vi.mock completely replaces the module and if we just return a functional component,
// React won't memoize it in the tests.
vi.mock("../EditableField", async (importOriginal) => {
	const React = await import("react");
	const MockEditableField = ({
		value,
		onChange,
		type = "text",
		className = "",
		formatDisplay,
		name,
		...props
	}) => {
		renderCount++;
		return (
			<input
				data-testid="editable-field"
				value={value}
				onChange={(e) => onChange(e.target.value, name)}
				{...props}
			/>
		);
	};
	return {
		default: React.memo(MockEditableField),
	};
});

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
	});
});

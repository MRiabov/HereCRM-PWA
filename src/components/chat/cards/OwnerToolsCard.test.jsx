import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import OwnerToolsCard from "./OwnerToolsCard";

describe("OwnerToolsCard", () => {
	it("renders tool name correctly", () => {
		render(
			<OwnerToolsCard tool="UpdateSettingsTool" data={{}} onExecute={vi.fn()} />
		);
		expect(screen.getAllByText(/UpdateSettings/i).length).toBeGreaterThan(0);
	});

	it("calls onExecute when button is clicked", () => {
		const mockExecute = vi.fn();
		render(
			<OwnerToolsCard
				tool="UpdateSettingsTool"
				data={{ setting: "theme", value: "dark" }}
				onExecute={mockExecute}
			/>
		);

		const button = screen.getByRole("button", { name: /Execute UpdateSettings/i });
		fireEvent.click(button);

		expect(mockExecute).toHaveBeenCalledWith("UpdateSettingsTool", {
			setting: "theme",
			value: "dark",
		});
	});
});

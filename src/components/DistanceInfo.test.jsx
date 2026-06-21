import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import DistanceInfo from "./DistanceInfo";

describe("DistanceInfo", () => {
	it("renders distance and unit", () => {
		render(
			<DistanceInfo
				distance={5.2}
				unit="km"
				origin="London"
				destination="Paris"
			/>,
		);
		expect(screen.getByText(/5.2 km travel/)).toBeInTheDocument();
	});

	it("renders nothing if distance is missing", () => {
		const { container } = render(
			<DistanceInfo distance={null} origin="London" destination="Paris" />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("opens maps on click", () => {
		const openSpy = vi.spyOn(window, "open").mockImplementation(() => {});
		render(
			<DistanceInfo
				distance={10}
				origin="Origin"
				destination="Destination"
			/>,
		);

		fireEvent.click(screen.getByRole("button"));
		expect(openSpy).toHaveBeenCalledWith(
			expect.stringContaining("origin=Origin&destination=Destination"),
			"_blank",
		);

		openSpy.mockRestore();
	});

	it("opens maps on Enter key", () => {
		const openSpy = vi.spyOn(window, "open").mockImplementation(() => {});
		render(
			<DistanceInfo
				distance={10}
				origin="Origin"
				destination="Destination"
			/>,
		);

		fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
		expect(openSpy).toHaveBeenCalled();
		openSpy.mockRestore();
	});
});

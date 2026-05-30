import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ImportMappingScreen from "./ImportMappingScreen";
import { api } from "../services/api";

const renderWithRouter = (ui, { route = "/", state = {} } = {}) => {
	return render(
		<MemoryRouter initialEntries={[{ pathname: route, state }]}>
			{ui}
		</MemoryRouter>,
	);
};

// Mock api
vi.mock("../services/api", () => ({
	api: {
		uploadFile: vi.fn(),
		importData: vi.fn(),
	},
}));

describe("ImportMappingScreen", () => {
	const mockFile = new File(["test"], "test.csv", { type: "text/csv" });

	it("renders header and titles", () => {
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });
		// Default entityType is customer
		expect(screen.getByText("Customer Mapping")).toBeInTheDocument();
		expect(screen.getByText("Verify AI suggestions")).toBeInTheDocument();
		expect(screen.getAllByText("CSV Column").length).toBeGreaterThan(0);
	});

	it("renders hardcoded mappings", () => {
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });
		expect(screen.getByText("Client Name")).toBeInTheDocument();
		expect(screen.getByText("Phone #")).toBeInTheDocument();
		expect(screen.getByText("Home Address")).toBeInTheDocument();
		expect(screen.getByText("Notes / History")).toBeInTheDocument();
	});

	it("shows uncertain match styling", () => {
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });
		expect(screen.getByText("Uncertain Match")).toBeInTheDocument();
	});

	it("allows changing a mapping", () => {
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });

		const selects = screen.getAllByRole("combobox");
		const nameSelect = selects[0];

		expect(nameSelect.value).toBe("name");

		fireEvent.change(nameSelect, { target: { value: "company_name" } });
		expect(nameSelect.value).toBe("company_name");
	});

	it("displays atomic import policy", () => {
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });
		expect(screen.getByText(/This import is/)).toBeInTheDocument();
		expect(screen.getByText(/atomic/)).toBeInTheDocument();
	});

	it("triggers import on button click", async () => {
		const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
		api.uploadFile.mockResolvedValue({ file_url: "http://example.com/file" });
		api.importData.mockResolvedValue({ status: "ok" });

		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });

		const importBtn = screen.getByText("Start Atomic Import");
		fireEvent.click(importBtn);

		await waitFor(() => {
			expect(api.uploadFile).toHaveBeenCalledWith(mockFile);
			expect(api.importData).toHaveBeenCalledWith(
				expect.objectContaining({
					file_url: "http://example.com/file",
					entity_type: "CUSTOMER",
				}),
			);
		});

		expect(alertMock).toHaveBeenCalledWith(
			expect.stringContaining("Customer import started successfully"),
		);
		alertMock.mockRestore();
	});
});

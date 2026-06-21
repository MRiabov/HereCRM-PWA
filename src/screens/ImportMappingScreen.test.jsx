import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ImportMappingScreen from "./ImportMappingScreen";
import { api } from "../services/api";

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		uploadFile: vi.fn(),
		importData: vi.fn(),
	},
}));

const renderWithRouter = (ui, { state = {} } = {}) => {
	return render(
		<MemoryRouter initialEntries={[{ pathname: "/import-mapping", state }]}>
			<Routes>
				<Route path="/import-mapping" element={ui} />
			</Routes>
		</MemoryRouter>
	);
};

describe("ImportMappingScreen", () => {
    const mockFile = new File(["test"], "test.csv", { type: "text/csv" });

	beforeEach(() => {
		vi.clearAllMocks();
        api.uploadFile.mockResolvedValue({ file_url: "http://example.com/test.csv" });
        api.importData.mockResolvedValue({ status: "started" });
	});

	it("renders header and titles", () => {
		renderWithRouter(<ImportMappingScreen />);
        // "Customer Mapping" because default type is customer
		expect(screen.getByText("Customer Mapping")).toBeInTheDocument();
		expect(screen.getByText("Verify AI suggestions")).toBeInTheDocument();
		expect(screen.getAllByText("CSV Column").length).toBeGreaterThan(0);
	});

	it("renders hardcoded mappings", () => {
		renderWithRouter(<ImportMappingScreen />);
		expect(screen.getByText("Client Name")).toBeInTheDocument();
		expect(screen.getByText("Phone #")).toBeInTheDocument();
		expect(screen.getByText("Home Address")).toBeInTheDocument();
		expect(screen.getByText("Notes / History")).toBeInTheDocument();
	});

	it("triggers import on button click with file", async () => {
		const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
		renderWithRouter(<ImportMappingScreen />, { state: { file: mockFile } });

		const importBtn = screen.getByText("Start Atomic Import");
		fireEvent.click(importBtn);

        await waitFor(() => {
            expect(api.uploadFile).toHaveBeenCalledWith(mockFile);
        });

        await waitFor(() => {
            expect(api.importData).toHaveBeenCalledWith({
                file_url: "http://example.com/test.csv",
                entity_type: "CUSTOMER", // default is customer
                mappings: expect.any(Array)
            });
        });

		expect(alertMock).toHaveBeenCalledWith("Customer import started successfully!");
		alertMock.mockRestore();
	});

    it("shows error if no file present", async () => {
        const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
        renderWithRouter(<ImportMappingScreen />, { state: {} }); // No file

        const importBtn = screen.getByText("Start Atomic Import");
        fireEvent.click(importBtn);

        await waitFor(() => {
             expect(alertMock).toHaveBeenCalledWith("Failed to start import: No file selected for import.");
        });

        expect(api.uploadFile).not.toHaveBeenCalled();
        alertMock.mockRestore();
    });
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import DataManagementScreen from "./DataManagementScreen";
import { api } from "../services/api";

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
	const actual = await vi.importActual("react-router-dom");
	return {
		...actual,
		useNavigate: () => mockNavigate,
	};
});

// Mock dependencies
vi.mock("../services/api", () => ({
	api: {
		getDataActivity: vi.fn(),
		generateExport: vi.fn(),
	},
}));

const renderWithRouter = (ui) => {
	return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe("DataManagementScreen", () => {
	const mockActivity = {
		imports: [
			{
				id: 1,
				filename: "customers.csv",
				status: "completed",
				created_at: new Date().toISOString(),
			},
		],
		exports: [
			{
				id: 1,
				query: "All data",
				status: "completed",
				public_url: "http://example.com/file.csv",
				created_at: new Date().toISOString(),
			},
		],
	};

	beforeEach(() => {
		vi.clearAllMocks();
		api.getDataActivity.mockResolvedValue(mockActivity);
	});

	it("renders activity after loading", async () => {
		renderWithRouter(<DataManagementScreen />);

		await waitFor(() => {
			expect(screen.getByText("customers.csv")).toBeInTheDocument();
			expect(screen.getByText("All data")).toBeInTheDocument();
		});
	});

	it("renders empty state when no activity", async () => {
		api.getDataActivity.mockResolvedValue({ imports: [], exports: [] });
		renderWithRouter(<DataManagementScreen />);

		await waitFor(() => {
			expect(screen.getByText("No recent activity")).toBeInTheDocument();
		});
	});

	it("allows changing export format", async () => {
		renderWithRouter(<DataManagementScreen />);

		const excelBtn = screen
			.getAllByText(/Excel/i)
			.find((el) => el.closest("button"));
		fireEvent.click(excelBtn);

		// Button should have primary border (active state)
		expect(excelBtn.closest("button")).toHaveClass("border-primary");
	});

	it("triggers export generation", async () => {
		api.generateExport.mockResolvedValue({ status: "triggered" });
		// Mock alert
		const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

		renderWithRouter(<DataManagementScreen />);

		// The component doesn't have a textarea placeholder like this, it's a select?
        // Wait, let's check DataManagementScreen.jsx content again.
        // It doesn't have a query input! It has Entity Selection and Format Selection.
        // Ah, the original test code was probably for an older version or I hallucinated the textarea.
        // Let's re-read DataManagementScreen.jsx content.
        /*
            <div className="space-y-2">
                <label ...>Data to Export</label>
                <select ...> ... </select>
            </div>
             // Format Selection ...
             <button onClick={handleGenerateExport} ...>Generate Export</button>
        */
        // There is NO query input in the component I read.
        // But `handleGenerateExport` uses `exportQuery`.
        // `const [exportQuery, setExportQuery] = useState("");`
        // But it's never set in the UI!
        // So `query` sent to API will be empty string.

		const exportBtn = screen.getByText("Generate Export");
		fireEvent.click(exportBtn);

		await waitFor(() => {
			expect(api.generateExport).toHaveBeenCalledWith({
				query: "",
				format: "Excel",
				entity_type: "ALL",
			});
		});

		expect(alertMock).toHaveBeenCalled();
		alertMock.mockRestore();
	});

	it("navigates to mapping screen when file is selected", async () => {
		renderWithRouter(<DataManagementScreen />);

		const fileInputs = document.querySelectorAll('input[type="file"]');
        const fileInput = fileInputs[0]; // Customer import is first
		const file = new File(["test"], "test.csv", { type: "text/csv" });

		fireEvent.change(fileInput, { target: { files: [file] } });

		expect(mockNavigate).toHaveBeenCalledWith("/import-mapping?type=customer", {
            state: { file: file }
        });
	});
});

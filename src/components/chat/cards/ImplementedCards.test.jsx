import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import UpdateSettingsCard from "./UpdateSettingsCard";
import QuickBooksCard from "./QuickBooksCard";
import { api } from "../../../services/api";

// Mock API
vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
		disconnectQB: vi.fn(),
		triggerQBSync: vi.fn(),
	},
}));

describe("ManageServiceCard", () => {
	const mockExecute = vi.fn();

	beforeEach(() => {
		mockExecute.mockClear();
	});

	it("renders 'New Service' for AddServiceTool", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockExecute}
			/>,
		);
		// It appears twice: in the header and as the default value for the name
		expect(screen.getAllByText("New Service")).toHaveLength(2);
		expect(screen.getByText("Create Service")).toBeInTheDocument();
	});

	it("renders 'Edit Service' for EditServiceTool", () => {
		render(
			<ManageServiceCard
				tool="EditServiceTool"
				data={{ name: "Cleaning", default_price: 100 }}
				onExecute={mockExecute}
			/>,
		);
		expect(screen.getByText("Edit Service")).toBeInTheDocument();
		expect(screen.getByText("Cleaning")).toBeInTheDocument();
        // Since EditableField uses formatted value, check for price text
		expect(screen.getByText("100")).toBeInTheDocument();
		expect(screen.getByText("Save Changes")).toBeInTheDocument();
	});

	it("renders 'Delete Service' with warning for DeleteServiceTool", () => {
		render(
			<ManageServiceCard
				tool="DeleteServiceTool"
				data={{ name: "Cleaning" }}
				onExecute={mockExecute}
			/>,
		);
		expect(screen.getByText("Delete Service")).toBeInTheDocument();
		expect(screen.getByText(/Are you sure you want to delete/)).toBeInTheDocument();
		expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
	});

	it("calls onExecute with payload on button click", () => {
		render(
			<ManageServiceCard
				tool="AddServiceTool"
				data={{}}
				onExecute={mockExecute}
			/>,
		);

        // Find input for name (EditableField switches to input on click, but initially it's a div with text)
        // Actually EditableField starts as view mode.
        // We can just click execute directly for this test.
		fireEvent.click(screen.getByText("Create Service"));

		expect(mockExecute).toHaveBeenCalledWith("AddServiceTool", expect.objectContaining({
            name: "New Service",
            default_price: 0
        }));
	});
});

describe("UpdateSettingsCard", () => {
	const mockExecute = vi.fn();

	it("renders settings keys formatted", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{ workflow_invoicing: true, some_other_key: "value" }}
				onExecute={mockExecute}
			/>,
		);
		expect(screen.getByText("Workflow Invoicing")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByText("Some Other Key")).toBeInTheDocument();
		expect(screen.getByText("value")).toBeInTheDocument();
	});

	it("calls onExecute on confirm", () => {
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{ key: "val" }}
				onExecute={mockExecute}
			/>,
		);
		fireEvent.click(screen.getByText("Confirm Update"));
		expect(mockExecute).toHaveBeenCalledWith("UpdateSettingsTool", { key: "val" });
	});
});

describe("QuickBooksCard", () => {
	const mockExecute = vi.fn();

	it("handles ConnectQuickBooksTool", async () => {
        api.getQBConnectUrl.mockResolvedValue({ url: "http://qb.com/connect" });

        // Mock window.location.assign (or just verify api call and execute)
        // Since JSDOM handles location differently, verification of href change is tricky without more complex setup.
        // We will just verify the API call and onExecute.

        // We need to stub window.location to allow assignment if we want to test it
        Object.defineProperty(window, 'location', {
            writable: true,
            value: { href: '' }
        });

		render(
			<QuickBooksCard
				tool="ConnectQuickBooksTool"
				onExecute={mockExecute}
			/>,
		);

        expect(screen.getByText("Connect to QuickBooks")).toBeInTheDocument();
        fireEvent.click(screen.getByText("Connect QuickBooks"));

        await waitFor(() => {
            expect(api.getQBConnectUrl).toHaveBeenCalled();
            expect(mockExecute).toHaveBeenCalledWith("ConnectQuickBooksTool", expect.objectContaining({ status: "redirecting" }));
            expect(window.location.href).toBe("http://qb.com/connect");
        });
	});

	it("handles DisconnectQuickBooksTool", async () => {
        api.disconnectQB.mockResolvedValue({});
        // Mock confirm to return true
        vi.spyOn(window, 'confirm').mockReturnValue(true);

		render(
			<QuickBooksCard
				tool="DisconnectQuickBooksTool"
				onExecute={mockExecute}
			/>,
		);

        expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
        fireEvent.click(screen.getByText("Disconnect"));

        await waitFor(() => {
            expect(api.disconnectQB).toHaveBeenCalled();
            expect(mockExecute).toHaveBeenCalledWith("DisconnectQuickBooksTool", { status: "disconnected" });
        });
	});

	it("handles GetSyncStatusTool", async () => {
        api.triggerQBSync.mockResolvedValue({});

		render(
			<QuickBooksCard
				tool="GetSyncStatusTool"
				data={{ last_sync: "Yesterday" }}
				onExecute={mockExecute}
			/>,
		);

        expect(screen.getByText("QuickBooks Status")).toBeInTheDocument();
        expect(screen.getByText(/Last Sync: Yesterday/)).toBeInTheDocument();

        fireEvent.click(screen.getByText("Sync Now"));

        await waitFor(() => {
            expect(api.triggerQBSync).toHaveBeenCalled();
            expect(mockExecute).toHaveBeenCalledWith("GetSyncStatusTool", { status: "sync_triggered" });
        });
	});
});

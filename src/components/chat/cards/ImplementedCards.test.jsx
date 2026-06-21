import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import UpdateSettingsCard from "./UpdateSettingsCard";
import ManageServiceCard from "./ManageServiceCard";
import ManageEmployeesCard from "./ManageEmployeesCard";
import BillingStatusCard from "./BillingStatusCard";
import QuickBooksCard from "./QuickBooksCard";
import ExitDataManagementCard from "./ExitDataManagementCard";

describe("UpdateSettingsCard", () => {
	it("renders settings correctly", () => {
		const data = {
			defaultCity: "Dublin",
			enableReminders: true,
			taxRate: 23,
		};
		render(<UpdateSettingsCard tool="UpdateSettingsTool" data={data} />);

		expect(screen.getByText("Default City")).toBeInTheDocument();
		expect(screen.getByText("Dublin")).toBeInTheDocument();
		expect(screen.getByText("Enable Reminders")).toBeInTheDocument();
		expect(screen.getByText("Enabled")).toBeInTheDocument();
		expect(screen.getByText("Tax Rate")).toBeInTheDocument();
		expect(screen.getByText("23")).toBeInTheDocument();
	});

	it("calls onExecute when confirm button is clicked", () => {
		const onExecute = vi.fn();
		render(
			<UpdateSettingsCard
				tool="UpdateSettingsTool"
				data={{}}
				onExecute={onExecute}
			/>,
		);

		fireEvent.click(screen.getByRole("button", { name: /Confirm Update/i }));
		expect(onExecute).toHaveBeenCalledWith("UpdateSettingsTool", expect.any(Object));
	});
});

describe("ManageServiceCard", () => {
	it("renders add service form correctly", () => {
		render(<ManageServiceCard tool="AddServiceTool" data={{}} />);
		expect(screen.getByText("New Service")).toBeInTheDocument();
		expect(screen.getByText("e.g. Window Cleaning")).toBeInTheDocument();
	});

	it("renders delete confirmation correctly", () => {
		const data = { name: "Test Service" };
		render(<ManageServiceCard tool="DeleteServiceTool" data={data} />);
		expect(screen.getByText("Delete Service")).toBeInTheDocument();
		expect(screen.getByText("Test Service")).toBeInTheDocument();
		expect(screen.getByText("Are you sure you want to delete this service?")).toBeInTheDocument();
	});
});

describe("ManageEmployeesCard", () => {
	it("renders employee list correctly", () => {
		const data = {
			employees: [
				{ id: 1, name: "John Doe", role: "EMPLOYEE" },
				{ id: 2, name: "Jane Smith", role: "MANAGER" },
			],
		};
		render(<ManageEmployeesCard tool="ManageEmployeesTool" data={data} />);
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText("Jane Smith")).toBeInTheDocument();
	});

	it("renders promote user confirmation correctly", () => {
		const data = { user: { name: "John Doe", role: "EMPLOYEE" } };
		render(<ManageEmployeesCard tool="PromoteUserTool" data={data} />);
		expect(screen.getByText("Promote Employee")).toBeInTheDocument();
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /Promote User/i })).toBeInTheDocument();
	});
});

describe("BillingStatusCard", () => {
	it("renders billing status correctly", () => {
		const data = {
			seat_count: 5,
			stripe_connected: true,
			billing_cycle_anchor: "2023-12-01T00:00:00Z",
		};
		render(<BillingStatusCard tool="GetBillingStatusTool" data={data} />);
		expect(screen.getByText("Seats")).toBeInTheDocument();
		expect(screen.getByText("5")).toBeInTheDocument();
		expect(screen.getByText("Payment Method")).toBeInTheDocument();
		expect(screen.getByText("Connected")).toBeInTheDocument();
	});
});

describe("QuickBooksCard", () => {
	it("renders connect prompt correctly", () => {
		render(<QuickBooksCard tool="ConnectQuickBooksTool" data={{}} />);
		expect(screen.getByText("QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Ready to Connect")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /Connect QuickBooks/i })).toBeInTheDocument();
	});

    it("handles connection execution", () => {
        const onExecute = vi.fn();
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => {});
        const data = { connect_url: "http://example.com" };

        render(<QuickBooksCard tool="ConnectQuickBooksTool" data={data} onExecute={onExecute} />);

        fireEvent.click(screen.getByRole("button", { name: /Connect QuickBooks/i }));

        expect(openSpy).toHaveBeenCalledWith("http://example.com", "_blank");
        expect(onExecute).toHaveBeenCalled();

        openSpy.mockRestore();
    });
});

describe("ExitDataManagementCard", () => {
	it("renders exit confirmation correctly", () => {
		render(<ExitDataManagementCard tool="ExitDataManagementTool" data={{}} />);
		expect(screen.getByText("Exit Mode")).toBeInTheDocument();
		expect(screen.getByText(/Are you sure you want to exit/i)).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /Confirm Exit/i })).toBeInTheDocument();
	});
});

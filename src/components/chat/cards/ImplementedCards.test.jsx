import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";
import ManageServiceCard from "./ManageServiceCard";
import BillingStatusCard from "./BillingStatusCard";
import ManageEmployeesCard from "./ManageEmployeesCard";
import ExitDataManagementCard from "./ExitDataManagementCard";
import QuickBooksCard from "./QuickBooksCard";

// Mock EditableField as it's a separate component
vi.mock("../EditableField", () => ({
    default: ({ value, onChange, placeholder, className }) => (
        <input
            data-testid="editable-field"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={className}
        />
    ),
}));

describe("UpdateSettingsCard", () => {
    it("renders settings and allows update", () => {
        const onExecute = vi.fn();
        const data = { theme: "dark", notifications: true };
        render(<UpdateSettingsCard tool="UpdateSettingsTool" data={data} onExecute={onExecute} />);

        // Title
        expect(screen.getAllByText("Update Settings")[0]).toBeInTheDocument();
        expect(screen.getByText("Theme")).toBeInTheDocument();
        // Check boolean rendering (Enable/Disabled)
        expect(screen.getByText("Enabled")).toBeInTheDocument();

        // Execute - button text is "Update Settings" inside the button
        // Find the button specifically to avoid confusion with title
        const button = screen.getByRole("button");
        fireEvent.click(button);
        expect(onExecute).toHaveBeenCalledWith("UpdateSettingsTool", expect.objectContaining({ theme: "dark", notifications: true }));
    });
});

describe("ManageServiceCard", () => {
    it("renders add service form", () => {
        const onExecute = vi.fn();
        render(<ManageServiceCard tool="AddServiceTool" data={{}} onExecute={onExecute} />);

        expect(screen.getByText("Add New Service")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Enter service name...")).toBeInTheDocument();
    });

    it("renders delete confirmation", () => {
        const onExecute = vi.fn();
        const data = { service_id: 123, name: "Test Service" };
        render(<ManageServiceCard tool="DeleteServiceTool" data={data} onExecute={onExecute} />);

        expect(screen.getByText("Delete Service")).toBeInTheDocument();
        expect(screen.getByText("Test Service")).toBeInTheDocument();
        expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
    });
});

describe("BillingStatusCard", () => {
    it("renders check status button", () => {
        const onExecute = vi.fn();
        render(<BillingStatusCard tool="GetBillingStatusTool" onExecute={onExecute} />);

        expect(screen.getByText("Billing Status")).toBeInTheDocument();
        expect(screen.getByText("Check Status")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button"));
        expect(onExecute).toHaveBeenCalled();
    });
});

describe("ManageEmployeesCard", () => {
    it("renders manage employees view", () => {
        const onExecute = vi.fn();
        render(<ManageEmployeesCard tool="ManageEmployeesTool" onExecute={onExecute} />);

        expect(screen.getByText("Manage Employees")).toBeInTheDocument();
        expect(screen.getByText("View Employees")).toBeInTheDocument();
    });

    it("renders promote confirmation", () => {
        const onExecute = vi.fn();
        render(<ManageEmployeesCard tool="PromoteUserTool" data={{ name: "John Doe" }} onExecute={onExecute} />);

        expect(screen.getByText("Promote Employee")).toBeInTheDocument();
        expect(screen.getByText("John Doe")).toBeInTheDocument();
        expect(screen.getByText("Confirm Promotion")).toBeInTheDocument();
    });
});

describe("ExitDataManagementCard", () => {
    it("renders exit confirmation", () => {
        const onExecute = vi.fn();
        render(<ExitDataManagementCard tool="ExitDataManagementTool" onExecute={onExecute} />);

        expect(screen.getByText("Exit Data Mode")).toBeInTheDocument();
        expect(screen.getByText("Exit Mode")).toBeInTheDocument();
    });
});

describe("QuickBooksCard", () => {
    it("renders connect button", () => {
        const onExecute = vi.fn();
        render(<QuickBooksCard tool="ConnectQuickBooksTool" onExecute={onExecute} />);

        expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
        expect(screen.getByText("Connect Now")).toBeInTheDocument();
    });

    it("renders disconnect button", () => {
        const onExecute = vi.fn();
        render(<QuickBooksCard tool="DisconnectQuickBooksTool" onExecute={onExecute} />);

        expect(screen.getByText("Disconnect QuickBooks")).toBeInTheDocument();
        expect(screen.getByText("Disconnect")).toBeInTheDocument();
    });
});

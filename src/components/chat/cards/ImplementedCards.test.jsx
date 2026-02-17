import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";

import UpdateSettingsCard from "./UpdateSettingsCard";
import ManageServiceCard from "./ManageServiceCard";
import ManageEmployeesCard from "./ManageEmployeesCard";
import BillingStatusCard from "./BillingStatusCard";
import QuickBooksCard from "./QuickBooksCard";
import ExitDataManagementCard from "./ExitDataManagementCard";

describe("New Chat Tool Cards", () => {
    const mockOnExecute = vi.fn();

    describe("UpdateSettingsCard", () => {
        it("renders settings and handles changes", () => {
            const data = {
                settings: {
                    business_name: "Test Biz",
                    enable_feature: true,
                    max_users: 5
                }
            };
            render(<UpdateSettingsCard tool="UpdateSettingsTool" data={data} onExecute={mockOnExecute} />);

            expect(screen.getByText("Business Name")).toBeInTheDocument();
            expect(screen.getByText("Test Biz")).toBeInTheDocument();
            expect(screen.getByText("Enabled")).toBeInTheDocument();
            expect(screen.getByText("5")).toBeInTheDocument();

            // Toggle boolean
            fireEvent.click(screen.getByText("Enabled"));
            // Should now show Disabled (in state, but component re-renders)
            // Wait, logic is internal state.
            expect(screen.getByText("Disabled")).toBeInTheDocument();

            // Save
            fireEvent.click(screen.getByText("Save Settings"));
            expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", {
                settings: expect.objectContaining({
                    business_name: "Test Biz",
                    enable_feature: false,
                    max_users: 5
                })
            });
        });
    });

    describe("ManageServiceCard", () => {
        it("renders add service form", () => {
            render(<ManageServiceCard tool="AddServiceTool" data={{}} onExecute={mockOnExecute} />);
            expect(screen.getAllByText("Add Service").length).toBeGreaterThan(0);
            expect(screen.getByText("e.g., Gutter Cleaning")).toBeInTheDocument();
        });

        it("renders delete confirmation", () => {
            render(<ManageServiceCard tool="DeleteServiceTool" data={{ name: "Old Service", price: 50 }} onExecute={mockOnExecute} />);
            expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
            expect(screen.getByText("Old Service")).toBeInTheDocument();
            expect(screen.getByText("$50.00")).toBeInTheDocument();
        });
    });

    describe("ManageEmployeesCard", () => {
        it("renders employee list", () => {
            const data = {
                employees: [
                    { id: 1, name: "Alice", role: "Owner" },
                    { id: 2, name: "Bob", role: "Member" }
                ]
            };
            render(<ManageEmployeesCard tool="ManageEmployeesTool" data={data} onExecute={mockOnExecute} />);
            expect(screen.getByText("Alice")).toBeInTheDocument();
            expect(screen.getByText("Bob")).toBeInTheDocument();
            expect(screen.getByText("Owner")).toBeInTheDocument();
        });

        it("renders promotion confirmation", () => {
            const data = { user: { name: "Bob", email: "bob@example.com" } };
            render(<ManageEmployeesCard tool="PromoteUserTool" data={data} onExecute={mockOnExecute} />);
            expect(screen.getByText("Confirm Promotion")).toBeInTheDocument();
            expect(screen.getByText("Bob")).toBeInTheDocument();
        });
    });

    describe("BillingStatusCard", () => {
        it("renders billing details", () => {
            const data = {
                plan: "Pro",
                seats: 5,
                credits: 1000,
                addons: ["SMS Pack"]
            };
            render(<BillingStatusCard tool="GetBillingStatusTool" data={data} onExecute={mockOnExecute} />);
            expect(screen.getByText("Pro")).toBeInTheDocument();
            expect(screen.getByText("5")).toBeInTheDocument();
            expect(screen.getByText("1000")).toBeInTheDocument();
            expect(screen.getByText("SMS Pack")).toBeInTheDocument();
        });
    });

    describe("QuickBooksCard", () => {
        it("renders connect button", () => {
            render(<QuickBooksCard tool="ConnectQuickBooksTool" data={{}} onExecute={mockOnExecute} />);
            expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
            expect(screen.getByText("Connect Now")).toBeInTheDocument();
        });

        it("renders sync status", () => {
            const data = {
                status: "Connected",
                last_sync: "2023-01-01T12:00:00Z",
                errors: []
            };
            render(<QuickBooksCard tool="GetSyncStatusTool" data={data} onExecute={mockOnExecute} />);
            expect(screen.getByText("QuickBooks Sync Status")).toBeInTheDocument();
            expect(screen.getByText("Connected")).toBeInTheDocument();
            expect(screen.getByText("All systems operational")).toBeInTheDocument();
        });
    });

    describe("ExitDataManagementCard", () => {
        it("renders exit confirmation", () => {
            render(<ExitDataManagementCard tool="ExitDataManagementTool" data={{}} onExecute={mockOnExecute} />);
            expect(screen.getByText("Data Management")).toBeInTheDocument();
            expect(screen.getByText("Confirm Exit")).toBeInTheDocument();
        });
    });
});

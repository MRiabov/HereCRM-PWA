import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ManageServiceCard from "./ManageServiceCard";
import UpdateSettingsCard from "./UpdateSettingsCard";
import QuickBooksCard from "./QuickBooksCard";
import ManageEmployeesCard from "./ManageEmployeesCard";
import BillingStatusCard from "./BillingStatusCard";
import ExitDataManagementCard from "./ExitDataManagementCard";

describe("Implemented Cards", () => {
	const mockOnExecute = vi.fn();

	beforeEach(() => {
		mockOnExecute.mockClear();
	});

	describe("ManageServiceCard", () => {
		it("renders AddServiceTool form", () => {
			render(
				<ManageServiceCard
					tool="AddServiceTool"
					data={{}}
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("Add New Service")).toBeInTheDocument();
			// EditableField renders placeholder as text initially
			expect(screen.getByText("Enter service name")).toBeInTheDocument();
			expect(screen.getByText("Create Service")).toBeInTheDocument();
		});

		it("calls onExecute with service data for AddServiceTool", () => {
			render(
				<ManageServiceCard
					tool="AddServiceTool"
					data={{}}
					onExecute={mockOnExecute}
				/>
			);

			// Click the placeholder text to switch to edit mode
			fireEvent.click(screen.getByText("Enter service name"));

			// Now the input should be available with the placeholder attribute
			const input = screen.getByPlaceholderText("Enter service name");
			fireEvent.change(input, {
				target: { value: "New Service" },
			});
			fireEvent.blur(input);

			fireEvent.click(screen.getByText("Create Service").closest("button"));

			expect(mockOnExecute).toHaveBeenCalledWith("AddServiceTool", expect.objectContaining({
				name: "New Service",
			}));
		});

		it("renders DeleteServiceTool confirmation", () => {
			render(
				<ManageServiceCard
					tool="DeleteServiceTool"
					data={{ name: "Old Service" }}
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("Delete Service?")).toBeInTheDocument();
			expect(screen.getByText("Old Service")).toBeInTheDocument();
			expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
		});

		it("calls onExecute for EditServiceTool", () => {
			render(
				<ManageServiceCard
					tool="EditServiceTool"
					data={{ name: "Service A", price: 100 }}
					onExecute={mockOnExecute}
				/>
			);

			fireEvent.click(screen.getByText("Update Service").closest("button"));
			expect(mockOnExecute).toHaveBeenCalledWith("EditServiceTool", expect.objectContaining({
				name: "Service A", price: 100
			}));
		});
	});

	describe("UpdateSettingsCard", () => {
		it("renders settings fields", () => {
			render(
				<UpdateSettingsCard
					tool="UpdateSettingsTool"
					data={{ marketing_enabled: true, company_name: "Acme" }}
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("Marketing Enabled")).toBeInTheDocument();
			expect(screen.getByText("Enabled")).toBeInTheDocument();
			expect(screen.getByText("Company Name")).toBeInTheDocument();
			expect(screen.getByText("Acme")).toBeInTheDocument();
		});

		it("updates settings and calls onExecute", () => {
			render(
				<UpdateSettingsCard
					tool="UpdateSettingsTool"
					data={{ company_name: "Acme" }}
					onExecute={mockOnExecute}
				/>
			);

			fireEvent.click(screen.getByText("Acme"));
			fireEvent.change(screen.getByDisplayValue("Acme"), {
				target: { value: "Acme Corp" },
			});
			fireEvent.blur(screen.getByDisplayValue("Acme Corp"));

			fireEvent.click(screen.getByText("Save Changes").closest("button"));

			expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", {
				company_name: "Acme Corp",
			});
		});

		it("handles number and boolean updates", () => {
			render(
				<UpdateSettingsCard
					tool="UpdateSettingsTool"
					data={{ max_users: 5, active: true }}
					onExecute={mockOnExecute}
				/>
			);

            // Update number
			fireEvent.click(screen.getByText("5"));
            // When editing, input value matches the prop value (number 5)
            const numInput = screen.getByDisplayValue("5");
			fireEvent.change(numInput, { target: { value: "10" } });
			fireEvent.blur(numInput);

            // Update boolean
            // Initially displayed as "Enabled" due to formatDisplay
            fireEvent.click(screen.getByText("Enabled"));
             // When editing, input value is boolean true (which renders as empty string or warning in some cases, but strictly in jsdom/react it might be string "true" or just val)
             // But checking getByDisplayValue might fail if it's strictly boolean.
             // Let's assume EditableField renders it.
             // If React warns, we might just checking that we can type "false"

             // We can find the input by role "textbox" since it's the only one active after click?
             // No, let's try getByDisplayValue("true") assuming standard behavior
            const boolInput = screen.getByDisplayValue("true");
            fireEvent.change(boolInput, { target: { value: "false" } });
            fireEvent.blur(boolInput);

			fireEvent.click(screen.getByText("Save Changes").closest("button"));

			expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", {
				max_users: 10,
                active: false
			});
		});
	});

	describe("QuickBooksCard", () => {
		it("renders Connect button", () => {
			render(
				<QuickBooksCard
					tool="ConnectQuickBooksTool"
					onExecute={mockOnExecute}
				/>
			);
            expect(screen.getByText("Connect Now")).toBeInTheDocument();
		});

        it("calls onExecute when Connect is clicked", () => {
			render(
				<QuickBooksCard
					tool="ConnectQuickBooksTool"
					onExecute={mockOnExecute}
				/>
			);
            fireEvent.click(screen.getByText("Connect Now").closest("button"));
            expect(mockOnExecute).toHaveBeenCalledWith("ConnectQuickBooksTool", undefined);
        });

		it("renders Disconnect button", () => {
			render(
				<QuickBooksCard
					tool="DisconnectQuickBooksTool"
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("Disconnect QuickBooks?")).toBeInTheDocument();
			expect(screen.getByText("Confirm Disconnect")).toBeInTheDocument();
		});

		it("renders Sync Status", () => {
			render(
				<QuickBooksCard
					tool="GetSyncStatusTool"
					data={{ status: "CONNECTED", lastSync: "2 mins ago" }}
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("QuickBooks Status")).toBeInTheDocument();
			expect(screen.getByText("CONNECTED")).toBeInTheDocument();
			expect(screen.getByText("2 mins ago")).toBeInTheDocument();
		});
	});

    describe("ManageEmployeesCard", () => {
		it("renders employee list", () => {
			render(
				<ManageEmployeesCard
					tool="ManageEmployeesTool"
					data={{ employees: [{ name: "Alice", role: "Technician" }] }}
					onExecute={mockOnExecute}
				/>
			);
			expect(screen.getByText("Manage Employees")).toBeInTheDocument();
			expect(screen.getByText("Alice")).toBeInTheDocument();
			expect(screen.getByText("Technician")).toBeInTheDocument();
		});

        it("renders Promote confirmation", () => {
             render(
				<ManageEmployeesCard
					tool="PromoteUserTool"
                    data={{ name: "John Doe" }}
					onExecute={mockOnExecute}
				/>
			);
            expect(screen.getByText("Promote User?")).toBeInTheDocument();
            expect(screen.getByText("John Doe")).toBeInTheDocument();
        });
    });

    describe("BillingStatusCard", () => {
        it("renders billing info", () => {
             render(
				<BillingStatusCard
					tool="GetBillingStatusTool"
                    data={{ plan: "Pro", status: "Active" }}
					onExecute={mockOnExecute}
				/>
			);
            expect(screen.getByText("Pro")).toBeInTheDocument();
            expect(screen.getByText("Active")).toBeInTheDocument();
        });

        it("calls onExecute when Manage Billing is clicked", () => {
             render(
				<BillingStatusCard
					tool="GetBillingStatusTool"
                    data={{}}
					onExecute={mockOnExecute}
				/>
			);
            fireEvent.click(screen.getByText("Manage Billing").closest("button"));
            expect(mockOnExecute).toHaveBeenCalled();
        });
    });

    describe("ExitDataManagementCard", () => {
        it("renders exit button", () => {
             render(
				<ExitDataManagementCard
					tool="ExitDataManagementTool"
					onExecute={mockOnExecute}
				/>
			);
            expect(screen.getByText("Exit Data Management?")).toBeInTheDocument();
            fireEvent.click(screen.getByText("Exit Mode"));
            expect(mockOnExecute).toHaveBeenCalledWith("ExitDataManagementTool", undefined);
        });
    });
});

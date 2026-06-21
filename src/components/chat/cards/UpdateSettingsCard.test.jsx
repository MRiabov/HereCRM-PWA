import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import UpdateSettingsCard from "./UpdateSettingsCard";

describe("UpdateSettingsCard", () => {
    const mockData = {
        workflow_invoicing: "always",
        default_city: "New York"
    };
    const mockOnExecute = vi.fn();

    it("renders correctly with data", () => {
        render(
            <UpdateSettingsCard
                tool="UpdateSettingsTool"
                data={mockData}
                onExecute={mockOnExecute}
            />
        );

        expect(screen.getByText("Update Settings")).toBeInTheDocument();
        expect(screen.getByText("Workflow Invoicing")).toBeInTheDocument();
        expect(screen.getByText("always")).toBeInTheDocument();
        expect(screen.getByText("Default City")).toBeInTheDocument();
        expect(screen.getByText("New York")).toBeInTheDocument();
        expect(screen.getByText("Confirm Update")).toBeInTheDocument();
    });

    it("renders correctly with no data", () => {
        render(
            <UpdateSettingsCard
                tool="UpdateSettingsTool"
                data={{}}
                onExecute={mockOnExecute}
            />
        );

        expect(screen.getByText("Update Settings")).toBeInTheDocument();
        expect(screen.getByText("No settings to update.")).toBeInTheDocument();
    });

    it("calls onExecute when Confirm Update button is clicked", () => {
        render(
            <UpdateSettingsCard
                tool="UpdateSettingsTool"
                data={mockData}
                onExecute={mockOnExecute}
            />
        );

        fireEvent.click(screen.getByText("Confirm Update"));
        expect(mockOnExecute).toHaveBeenCalledWith("UpdateSettingsTool", mockData);
    });

    it("shows execution confirmation when isExecuted is true", () => {
        render(
            <UpdateSettingsCard
                tool="UpdateSettingsTool"
                data={mockData}
                onExecute={mockOnExecute}
                isExecuted={true}
            />
        );

        expect(screen.queryByText("Confirm Update")).not.toBeInTheDocument();
        expect(screen.getByText("Settings Updated")).toBeInTheDocument();
    });
});

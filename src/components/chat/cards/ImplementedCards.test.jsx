import React from "react";
import { render, screen } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";
import ChatToolCard from "../../ChatToolCard";
import { useSettings } from "../../../context/SettingsContext";

// Mock dependencies
vi.mock("../../../context/SettingsContext", () => ({
	useSettings: vi.fn(),
}));

vi.mock("../../../services/api", () => ({
	api: {
		getQBConnectUrl: vi.fn(),
		disconnectQB: vi.fn(),
		createService: vi.fn(),
		updateService: vi.fn(),
		deleteService: vi.fn(),
	},
}));

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe("ChatToolCard Integration", () => {
	beforeEach(() => {
		useSettings.mockReturnValue({
			settings: {},
			updateSettings: vi.fn(),
			fetchSettings: vi.fn(),
		});
	});

	it("renders ManageServiceCard for AddServiceTool", () => {
		render(<ChatToolCard tool="AddServiceTool" data={{}} />);
		expect(screen.getByText("New Service")).toBeInTheDocument();
	});

	it("renders ManageServiceCard for EditServiceTool", () => {
		render(
			<ChatToolCard
				tool="EditServiceTool"
				data={{ id: 1, name: "Test" }}
			/>,
		);
		expect(screen.getByText("Edit Service")).toBeInTheDocument();
	});

	it("renders UpdateSettingsCard for UpdateSettingsTool", () => {
		render(
			<ChatToolCard
				tool="UpdateSettingsTool"
				data={{ setting: "value" }}
			/>,
		);
		expect(screen.getByText("Update Settings")).toBeInTheDocument();
	});

	it("renders QuickBooksCard for ConnectQuickBooksTool", () => {
		render(
			<ChatToolCard
				tool="ConnectQuickBooksTool"
				data={{}}
			/>,
		);
		expect(screen.getByText("QuickBooks")).toBeInTheDocument();
		expect(screen.getByText("Connect QuickBooks")).toBeInTheDocument();
	});
});

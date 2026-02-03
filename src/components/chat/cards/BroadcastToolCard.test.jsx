import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import BroadcastToolCard from "./BroadcastToolCard";
import { api } from "../../../services/api";

// Mock dependencies
vi.mock("../../../services/api", () => ({
	api: {
		listTemplates: vi.fn(),
		previewAudience: vi.fn(),
	},
}));

// Mock EditableField because testing its internal state change adds complexity
// We want to test BroadcastToolCard logic, not EditableField interactions
vi.mock("../EditableField", () => ({
	default: ({ value, onChange, placeholder, className }) => (
		<input
			data-testid="editable-field"
			placeholder={placeholder}
			value={value}
			onChange={(e) => onChange(e.target.value)}
			className={className}
		/>
	),
}));

describe("BroadcastToolCard", () => {
	const mockOnExecute = vi.fn();
	const mockData = {
		recipient_query: "active_customers",
		channel: "whatsapp",
	};

	beforeEach(() => {
		vi.clearAllMocks();
		api.listTemplates.mockResolvedValue([
			{
				id: 1,
				name: "Promo Template",
				body: "Hello {{name}}, check out our offer!",
				components: [{ type: "BODY", text: "Hello {{name}}, check out our offer!" }],
			},
			{
				id: 2,
				name: "Alert Template",
				body: "Urgent update.",
				components: [{ type: "BODY", text: "Urgent update." }],
			},
		]);
		api.previewAudience.mockResolvedValue({ count: 42 });
	});

	it("renders initial state correctly", async () => {
		render(<BroadcastToolCard data={mockData} onExecute={mockOnExecute} />);

		// Check Recipient Field
		expect(screen.getByDisplayValue("active_customers")).toBeInTheDocument();

		// Check Channel Select
		expect(screen.getByDisplayValue("WhatsApp")).toBeInTheDocument();

		// Check Template Select
		expect(screen.getByText("Select template...")).toBeInTheDocument();

		// Wait for recipient count
		await waitFor(() => {
			expect(screen.getByText("42 contacts")).toBeInTheDocument();
		});
	});

	it("fetches and displays templates", async () => {
		render(<BroadcastToolCard data={mockData} onExecute={mockOnExecute} />);

		await waitFor(() => {
			expect(screen.getByText("Promo Template")).toBeInTheDocument();
			expect(screen.getByText("Alert Template")).toBeInTheDocument();
		});
	});

	it("updates recipient count when query changes", async () => {
		render(<BroadcastToolCard data={mockData} onExecute={mockOnExecute} />);

		await waitFor(() => {
			expect(api.previewAudience).toHaveBeenCalledWith(
				"active_customers",
				"whatsapp",
			);
		});

		// Change recipient query
		const recipientInput = screen.getAllByTestId("editable-field")[0];
		fireEvent.change(recipientInput, { target: { value: "new_segment" } });

		// Wait for debounce and new call
		await waitFor(() => {
			expect(api.previewAudience).toHaveBeenCalledWith(
				"new_segment",
				"whatsapp",
			);
		}, { timeout: 1000 });
	});

	it("populates body and subject when template is selected", async () => {
		render(<BroadcastToolCard data={mockData} onExecute={mockOnExecute} />);

		await waitFor(() => {
			expect(screen.getByText("Promo Template")).toBeInTheDocument();
		});

		// Select template. There are two selects: Channel and Template.
		// We can find them by the label associated with them.
		// The label "Template" is followed by the select.
		// Using getAllByRole because labels are not properly associated with 'for' attribute in the component
		const selects = screen.getAllByRole("combobox");
		// Index 0 is Channel, Index 1 is Template
		fireEvent.change(selects[1], { target: { value: "1" } });

		await waitFor(() => {
			const inputs = screen.getAllByTestId("editable-field");
			// Index 1 is Subject, Index 2 is Body (Index 0 is Recipient)
			expect(inputs[1]).toHaveValue("Promo Template");
			expect(inputs[2]).toHaveValue("Hello {{name}}, check out our offer!");
		});
	});

	it("executes MassEmailTool on confirm", async () => {
		render(<BroadcastToolCard data={mockData} onExecute={mockOnExecute} />);

		// Fill in required fields
		const inputs = screen.getAllByTestId("editable-field");
		// Recipient is already set
		// Subject
		fireEvent.change(inputs[1], { target: { value: "My Subject" } });
		// Body
		fireEvent.change(inputs[2], { target: { value: "My Message" } });

		const confirmBtn = screen.getByText("Confirm Broadcast");
		expect(confirmBtn).not.toBeDisabled();

		fireEvent.click(confirmBtn);

		expect(mockOnExecute).toHaveBeenCalledWith("MassEmailTool", {
			recipient_query: "active_customers",
			channel: "whatsapp",
			subject: "My Subject",
			body: "My Message",
		});
	});

	it("renders prepared state and handles blast execution", async () => {
		const preparedData = {
			...mockData,
			status: "prepared",
			campaign_id: 123,
			recipient_count: 100,
		};

		render(
			<BroadcastToolCard
				tool="MassEmailTool"
				data={preparedData}
				onExecute={mockOnExecute}
			/>,
		);

		expect(screen.getByText("Broadcast Prepared")).toBeInTheDocument();
		expect(screen.getByText("#123")).toBeInTheDocument();

		const sendBtn = screen.getByText("Send it Now");
		fireEvent.click(sendBtn);

		expect(mockOnExecute).toHaveBeenCalledWith("ExecuteBlastTool", {
			campaign_id: 123,
		});
	});

	it("renders executed state correctly", async () => {
		const executedData = {
			...mockData,
			status: "executed",
			campaign_id: 123,
		};

		render(
			<BroadcastToolCard
				tool="MassEmailTool"
				data={executedData}
				onExecute={mockOnExecute}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Broadcast Sent")).toBeInTheDocument();
		expect(screen.getByText("Campaign #123 Active")).toBeInTheDocument();
	});
});

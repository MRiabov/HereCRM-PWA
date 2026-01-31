import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import SendInvoiceCard from "./SendInvoiceCard";

describe("SendInvoiceCard", () => {
	it("renders proposal state correctly", () => {
		const onExecute = vi.fn();
		const data = { customer_name: "John Doe", amount: 100 };
		render(
			<SendInvoiceCard
				tool="SendInvoiceTool"
				data={data}
				onExecute={onExecute}
			/>,
		);

		// There might be multiple elements with "Send Invoice" (title and button)
		expect(screen.getAllByText("Send Invoice").length).toBeGreaterThan(0);
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.getByText("$100")).toBeInTheDocument();

		const button = screen.getByRole("button", { name: /Send Invoice/i });
		expect(button).toBeInTheDocument();
		fireEvent.click(button);

		expect(onExecute).toHaveBeenCalledWith("SendInvoiceTool", data);
	});

	it("renders executed state correctly", () => {
		render(
			<SendInvoiceCard
				tool="SendInvoiceTool"
				data={{ customer_name: "John Doe" }}
				onExecute={vi.fn()}
				isExecuted={true}
			/>,
		);

		expect(screen.getByText("Invoice Sent")).toBeInTheDocument();
		expect(
			screen.getByText(/Invoice has been sent to John Doe/),
		).toBeInTheDocument();
	});
});

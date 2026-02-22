import { describe, it, expect } from "vitest";
import { groupMessagesByDate } from "./chatUtils";

describe("groupMessagesByDate", () => {
	it("groups messages by date", () => {
		const today = new Date();
		const yesterday = new Date(today);
		yesterday.setDate(yesterday.getDate() - 1);
		const lastWeek = new Date(today);
		lastWeek.setDate(lastWeek.getDate() - 7);

		const messages = [
			{ id: 1, timestamp: lastWeek.toISOString(), text: "Last week" },
			{ id: 2, timestamp: yesterday.toISOString(), text: "Yesterday" },
			{ id: 3, timestamp: today.toISOString(), text: "Today" },
			{ id: 4, timestamp: today.toISOString(), text: "Today 2" },
		];

		const grouped = groupMessagesByDate(messages);

		expect(grouped.length).toBe(7); // 3 separators + 4 messages
		expect(grouped[0].type).toBe("date-separator");
		expect(grouped[0].date).not.toBe("Today");
		expect(grouped[0].date).not.toBe("Yesterday");

		expect(grouped[2].type).toBe("date-separator");
		expect(grouped[2].date).toBe("Yesterday");

		expect(grouped[4].type).toBe("date-separator");
		expect(grouped[4].date).toBe("Today");
	});

	it("handles empty messages", () => {
		const grouped = groupMessagesByDate([]);
		expect(grouped).toEqual([]);
	});

	it("handles messages without timestamps (defaults to today)", () => {
		const messages = [{ id: 1, text: "No timestamp" }];
		const grouped = groupMessagesByDate(messages);

		expect(grouped.length).toBe(2);
		expect(grouped[0].type).toBe("date-separator");
		expect(grouped[0].date).toBe("Today");
	});
});

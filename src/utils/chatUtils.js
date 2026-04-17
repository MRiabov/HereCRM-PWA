export const parseResponse = (content) => {
	let parsed = content;
	try {
		// If it's a string that looks like JSON, parse it
		if (
			typeof content === "string" &&
			(content.trim().startsWith("{") || content.trim().startsWith("["))
		) {
			parsed = JSON.parse(content);
		}

		// Handle nested JSON in 'content' field if it exists
		if (
			parsed &&
			typeof parsed === "object" &&
			parsed.content &&
			typeof parsed.content === "string"
		) {
			try {
				if (
					parsed.content.trim().startsWith("{") ||
					parsed.content.trim().startsWith("[")
				) {
					const nestedParsed = JSON.parse(parsed.content);
					// Merge nested content if it looks like a tool response
					if (nestedParsed.tool || nestedParsed.status === "proposed") {
						parsed = {
							...parsed,
							...nestedParsed,
							// Use nested content as the main text if it's not just the tool data
							text:
								nestedParsed.content ||
								nestedParsed.message ||
								parsed.text ||
								"",
						};
					}
				}
			} catch (e) {
				// Nested parsing failed, ignore
			}
		}

		// Now handle the parsed object (or the original if it was already an object)
		if (parsed && typeof parsed === "object") {
			// Detect tool calls or generic 'card' type
			if (
				parsed.tool ||
				parsed.type === "job_draft" ||
				parsed.type === "card" ||
				parsed.isCard ||
				parsed.status === "proposed"
			) {
				// Filter out generic AI text
				let displayText = parsed.text || parsed.content || parsed.message || "";
				if (
					displayText ===
						"I've prepared a draft for you. Please confirm below." ||
					displayText.includes("prepared a draft")
				) {
					displayText = "";
				}

				return {
					text: displayText,
					isCard: true,
					isExecuted: parsed.is_executed || parsed.isExecuted || false,
					tool: parsed.tool || "AddJobTool", // Default for legacy/v1 drafts
					cardData: parsed.data || parsed,
				};
			}
		}
	} catch (e) {
		// Not JSON or failed to parse, treat as plain text
	}
	return {
		text:
			parsed?.content ||
			parsed?.message ||
			parsed?.text ||
			(typeof content === "string" ? content : JSON.stringify(content)),
		isCard: false,
	};
};

export const groupMessagesByDate = (messages) => {
	if (!messages || messages.length === 0) return [];

	const formatDateHeader = (dateObj) => {
		if (!dateObj) return "Today";
		const now = new Date();
		const yesterday = new Date(now);
		yesterday.setDate(yesterday.getDate() - 1);

		if (dateObj.toDateString() === now.toDateString()) return "Today";
		if (dateObj.toDateString() === yesterday.toDateString()) return "Yesterday";
		return dateObj.toLocaleDateString("en-US", {
			weekday: "long",
			month: "short",
			day: "numeric",
		});
	};

	const flatList = [];
	let lastDateStr = null;

	messages.forEach((msg) => {
		// Handle optimistic messages without explicit timestamp by assuming "now"
		const dateObj = msg.timestamp ? new Date(msg.timestamp) : new Date();
		const dateStr = dateObj.toDateString();

		if (dateStr !== lastDateStr) {
			flatList.push({
				type: "separator",
				label: formatDateHeader(dateObj),
				id: `sep-${dateStr}-${flatList.length}`,
			});
			lastDateStr = dateStr;
		}
		flatList.push(msg);
	});

	return flatList;
};

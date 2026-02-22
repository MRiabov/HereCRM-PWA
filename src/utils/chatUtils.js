export const groupMessagesByDate = (messages) => {
	if (!messages || messages.length === 0) return [];

	const grouped = [];
	let lastDate = null;

	messages.forEach((msg) => {
		// If message has no timestamp, treat it as today
		const msgDate = msg.timestamp ? new Date(msg.timestamp) : new Date();
		const dateStr = msgDate.toDateString();

		if (dateStr !== lastDate) {
			let label = dateStr;
			const today = new Date();
			const yesterday = new Date(today);
			yesterday.setDate(yesterday.getDate() - 1);

			if (dateStr === today.toDateString()) {
				label = "Today";
			} else if (dateStr === yesterday.toDateString()) {
				label = "Yesterday";
			} else {
				label = msgDate.toLocaleDateString(undefined, {
					weekday: "short",
					month: "short",
					day: "numeric",
				});
			}

			grouped.push({
				type: "date-separator",
				date: label,
				id: `date-${dateStr}`,
			});
			lastDate = dateStr;
		}

		grouped.push(msg);
	});

	return grouped;
};

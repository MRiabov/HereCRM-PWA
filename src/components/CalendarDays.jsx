import React from "react";

const CalendarDays = ({ days, selectedDate, onSelectDate }) => {
	const formatDate = (date) => {
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	};
	const currentFullDate = formatDate(selectedDate);

	const handleKeyDown = (e, dateObj) => {
		if (e.key === "Enter" || e.key === " ") {
			onSelectDate(dateObj);
		}
	};

	return (
		<div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pt-4 pb-4">
			{days.map((d, i) => {
				const active = d.fullDate === currentFullDate;
				return (
					<div
						key={d.fullDate}
						onClick={() => onSelectDate(d.dateObj)}
						onKeyDown={(e) => handleKeyDown(e, d.dateObj)}
						role="button"
						tabIndex={0}
						style={{ animationDelay: `${i * 50}ms` }}
						className={`flex flex-col items-center justify-center min-w-[60px] h-[80px] rounded-2xl border shrink-0 transition-all duration-300 ease-spring cursor-pointer outline-none focus:ring-2 focus:ring-primary ${
							active
								? "bg-primary text-white shadow-glow scale-105 border-transparent"
								: "bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 shadow-sm hover:scale-95 active:scale-90"
						}`}
					>
						<span
							className={`text-xs font-semibold uppercase transition-colors duration-300 ${active ? "text-green-100" : "text-gray-400"}`}
						>
							{d.dayName}
						</span>
						<span
							className={`text-lg font-bold transition-colors duration-300 ${active ? "text-white" : "text-gray-600 dark:text-gray-300"}`}
						>
							{d.dayNumber}
						</span>
						<div
							className={`w-1 h-1 bg-white rounded-full mt-1 transition-all duration-300 ${active ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
						></div>
					</div>
				);
			})}
		</div>
	);
};

export default CalendarDays;

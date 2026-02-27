import React from "react";

const CalendarStrip = ({ selectedDate, onSelectDate, viewDate, onPrev, onNext }) => {
	const formatDate = (date) => {
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	};

	const generateCalendarDays = () => {
		const days = [];
		const start = new Date(viewDate);
		for (let i = 0; i < 5; i++) {
			const date = new Date(start);
			date.setDate(start.getDate() + i);
			days.push({
				dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
				dayNumber: date.getDate().toString(),
				fullDate: formatDate(date),
				dateObj: date,
			});
		}
		return days;
	};

	const calendarDays = generateCalendarDays();
	const currentFullDate = formatDate(selectedDate);

	return (
		<section className="py-4 px-4 bg-background-light dark:bg-background-dark shrink-0">
			<div className="flex items-center justify-between mb-0 px-2">
				<h2 className="text-xl font-bold text-gray-800 dark:text-white transition-all duration-300">
					{viewDate.toLocaleDateString("en-US", {
						month: "long",
						year: "numeric",
					})}
				</h2>
				<div className="flex gap-2">
					<button
						onClick={onPrev}
						className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
					>
						<span className="material-icons-round text-gray-500 dark:text-gray-400">
							chevron_left
						</span>
					</button>
					<button
						onClick={onNext}
						className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
					>
						<span className="material-icons-round text-gray-500 dark:text-gray-400">
							chevron_right
						</span>
					</button>
				</div>
			</div>
			<div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pt-4 pb-4">
				{calendarDays.map((d, i) => {
					const active = d.fullDate === currentFullDate;
					return (
						<div
							key={d.fullDate}
							onClick={() => onSelectDate(d.dateObj)}
							style={{ animationDelay: `${i * 50}ms` }}
							className={`flex flex-col items-center justify-center min-w-[60px] h-[80px] rounded-2xl border shrink-0 transition-all duration-300 ease-spring cursor-pointer ${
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
		</section>
	);
};

export default CalendarStrip;

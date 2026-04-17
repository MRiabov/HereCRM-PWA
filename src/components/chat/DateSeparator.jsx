import React from "react";

const DateSeparator = ({ date }) => {
	return (
		<div className="flex justify-center my-4 animate-in fade-in zoom-in duration-300">
			<span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full shadow-sm border border-slate-200 dark:border-slate-700/50 backdrop-blur-sm">
				{date}
			</span>
		</div>
	);
};

export default DateSeparator;

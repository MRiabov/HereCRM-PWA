import React from "react";

const ThinkingIndicator = () => {
	return (
		<div className="flex gap-3 w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
			<div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white shadow-sm self-end mb-1">
				<span className="material-icons-round text-md">smart_toy</span>
			</div>
			<div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50 w-fit mb-1 flex items-center gap-1">
				<span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
				<span
					className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
					style={{ animationDelay: "0.2s" }}
				></span>
				<span
					className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
					style={{ animationDelay: "0.4s" }}
				></span>
			</div>
		</div>
	);
};

export default ThinkingIndicator;

import React from "react";

const LeaveBusinessCard = ({ tool, data, onExecute, isExecuted = false }) => {
	// If executed, show a farewell message
	if (isExecuted) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
				<div className="p-4 flex items-center gap-3">
					<div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
						<span className="material-icons-round">exit_to_app</span>
					</div>
					<div>
						<h3 className="text-sm font-bold text-slate-800 dark:text-white">
							Request Sent
						</h3>
						<p className="text-xs text-slate-500">
							You have requested to leave the business.
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-red-200 dark:border-red-900 overflow-hidden w-full mt-2">
			<div className="bg-red-50 dark:bg-red-900/20 px-4 py-3 border-b border-red-100 dark:border-red-800/30 flex items-center gap-2">
				<span className="material-icons-round text-red-500 text-sm">warning</span>
				<span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wide">
					Leave Business
				</span>
			</div>
			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					Are you sure you want to leave this business? You will lose access to
					all data and this action cannot be undone immediately.
				</p>
				<div className="flex gap-3">
					<button
						onClick={() => onExecute(tool, { confirmed: true })}
						className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Yes, Leave</span>
						<span className="material-icons-round text-lg">logout</span>
					</button>
				</div>
			</div>
		</div>
	);
};

export default LeaveBusinessCard;

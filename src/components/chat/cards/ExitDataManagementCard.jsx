import React from "react";

const ExitDataManagementCard = ({ tool, data, onExecute, isExecuted }) => {
	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="p-4 space-y-3">
				<div className="flex items-center gap-2 mb-2">
					<span className="material-icons-round text-slate-500">exit_to_app</span>
					<h3 className="font-bold text-slate-800 dark:text-slate-100">Exit Data Management?</h3>
				</div>
				<p className="text-sm text-slate-600 dark:text-slate-400">
					You are about to exit data management mode.
				</p>
				{!isExecuted && (
					<button
						onClick={() => onExecute(tool, data)}
						className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg"
					>
						Exit Mode
					</button>
				)}
			</div>
		</div>
	);
};

export default ExitDataManagementCard;

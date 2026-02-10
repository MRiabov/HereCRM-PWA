import React from "react";

const ExitDataManagementCard = ({
	tool: _tool,
	data: _data,
	onExecute: _onExecute,
	isExecuted: _isExecuted = false,
}) => {
	// Automatically execute if not already executed?
	// Or just show a message.
	// Since this tool likely just signals a state change in the backend, we can just show a confirmation.

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						logout
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Data Management
					</span>
				</div>
			</div>

			<div className="p-4 flex flex-col items-center text-center space-y-2">
				<div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-500 mb-2">
					<span className="material-icons-round text-2xl">check</span>
				</div>
				<h3 className="text-sm font-semibold text-slate-800 dark:text-white">
					Exited Data Management Mode
				</h3>
				<p className="text-xs text-slate-500 dark:text-slate-400">
					You have successfully exited data management. You can now resume
					normal operations.
				</p>
			</div>
		</div>
	);
};

export default ExitDataManagementCard;

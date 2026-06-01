import React from "react";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted }) => {
	// Create a user-friendly title based on the tool name
	const getTitle = () => {
		const name = tool.replace("Tool", "");
		// Insert space before capital letters
		return name.replace(/([A-Z])/g, " $1").trim();
	};

	const getIcon = () => {
		if (tool.includes("Settings")) return "settings";
		if (tool.includes("Service")) return "build_circle";
		if (tool.includes("Employee") || tool.includes("User")) return "group";
		if (tool.includes("Billing")) return "credit_card";
		return "admin_panel_settings";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-amber-50 to-white dark:from-amber-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-amber-100 dark:border-amber-900/30 flex justify-between items-center">
				<div className="flex items-center gap-2">
					<div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
						<span className="material-icons-round text-lg">{getIcon()}</span>
					</div>
					<div>
						<h3 className="font-bold text-slate-800 dark:text-white text-sm tracking-tight">
							{getTitle()}
						</h3>
						<p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-wider">
							Owner Action
						</p>
					</div>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					You are about to execute an administrative action. Please review the details below.
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
							Action Parameters
						</div>
						<div className="space-y-2">
							{Object.entries(data).map(([key, value]) => (
								<div key={key} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
									<span className="text-xs font-medium text-slate-500 dark:text-slate-400 min-w-[120px]">
										{key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}:
									</span>
									<span className="text-sm text-slate-800 dark:text-slate-200 font-medium break-all">
										{typeof value === 'object' ? JSON.stringify(value) : String(value)}
									</span>
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-amber-500 hover:bg-amber-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Action Completed</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Confirm {getTitle()}</span>
							<span className="material-icons-round text-lg">admin_panel_settings</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

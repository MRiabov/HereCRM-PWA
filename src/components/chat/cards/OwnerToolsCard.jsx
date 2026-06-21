import React from "react";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted }) => {
	// Format tool name for display (e.g., UpdateSettingsTool -> Update Settings)
	const displayName = tool
		.replace("Tool", "")
		.replace(/([A-Z])/g, " $1")
		.trim();

	// Provide descriptions based on tool name
	const getToolDescription = () => {
		switch (tool) {
			case "UpdateSettingsTool":
				return "Update company and platform settings.";
			case "ManageEmployeesTool":
				return "Manage employee roles, wages, and status.";
			case "AddServiceTool":
				return "Add a new service offering to your business.";
			case "EditServiceTool":
				return "Modify an existing service offering.";
			case "DeleteServiceTool":
				return "Remove a service offering from your catalog.";
			case "GetBillingStatusTool":
				return "Check current platform billing and subscription status.";
			case "ExitDataManagementTool":
				return "Exit data management or import processes.";
			case "GetWorkflowSettingsTool":
				return "Review current automated workflow configurations.";
			case "UpdateWorkflowSettingsTool":
				return "Modify automated workflow configurations.";
			case "PromoteUserTool":
				return "Promote a user to a higher role or permissions.";
			case "DismissUserTool":
				return "Dismiss a user or revoke access.";
			default:
				return `Execute owner-level tool: ${displayName}`;
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-amber-50 to-white dark:from-amber-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-symbols-outlined text-amber-600 dark:text-amber-500 text-sm bg-amber-100 dark:bg-amber-900/30 p-1 rounded-md">
						admin_panel_settings
					</span>
					<span className="text-xs font-bold text-amber-700 dark:text-amber-500 tracking-wide uppercase">
						{displayName}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-700 dark:text-slate-300">
					{getToolDescription()}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
							Parameters
						</h4>
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-mono">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
							: "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20 hover:shadow-amber-600/40 active:scale-[0.98]"
					}`}
				>
					<span>{isExecuted ? "Executed" : `Confirm ${displayName}`}</span>
					{!isExecuted && <span className="material-symbols-outlined text-lg">check_circle</span>}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

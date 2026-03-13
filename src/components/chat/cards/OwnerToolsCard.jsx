import React from "react";

const toolDescriptions = {
	UpdateSettingsTool: "Update application settings and configurations.",
	ManageEmployeesTool: "Manage employees, roles, and access levels.",
	AddServiceTool: "Add a new service to the catalog.",
	EditServiceTool: "Edit an existing service in the catalog.",
	DeleteServiceTool: "Remove a service from the catalog.",
	GetBillingStatusTool: "View current billing status and subscription details.",
	ExitDataManagementTool: "Exit the data management or import process.",
	GetWorkflowSettingsTool: "Retrieve current automated workflow settings.",
	UpdateWorkflowSettingsTool: "Update automated workflow settings.",
	PromoteUserTool: "Promote a user to a higher role (e.g., manager).",
	DismissUserTool: "Dismiss a user or revoke their access.",
};

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted }) => {
	const description =
		toolDescriptions[tool] ||
		`Execute ${tool.replace("Tool", "")} action as an owner.`;

	const handleExecute = () => {
		if (onExecute) {
			onExecute(tool, data);
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-purple-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-600 dark:text-purple-400 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						admin_panel_settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool.replace("Tool", "")}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{description}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={handleExecute}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed shadow-none"
							: "bg-purple-600 hover:bg-purple-700 text-white hover:shadow-lg"
					}`}
				>
					<span>
						{isExecuted ? "Executed" : `Execute ${tool.replace("Tool", "")}`}
					</span>
					{!isExecuted && (
						<span className="material-icons-round text-lg">play_arrow</span>
					)}
					{isExecuted && (
						<span className="material-icons-round text-lg">check_circle</span>
					)}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

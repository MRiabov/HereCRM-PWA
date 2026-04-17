import React from "react";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const handleExecute = () => {
		onExecute(tool, data);
	};

	let title = "Settings";
	let icon = "settings";
	let description = "Execute owner setting tool.";

	if (tool === "UpdateSettingsTool") {
		title = "Update Settings";
		description = "Execute to update business settings.";
	} else if (tool === "AddServiceTool") {
		title = "Add Service";
		description = "Execute to add a new service.";
	} else if (tool === "EditServiceTool") {
		title = "Edit Service";
		description = "Execute to edit an existing service.";
	} else if (tool === "DeleteServiceTool") {
		title = "Delete Service";
		description = "Execute to delete a service.";
	} else if (tool === "GetBillingStatusTool") {
		title = "Billing Status";
		description = "Check the current billing status.";
	} else if (tool === "ManageEmployeesTool") {
		title = "Manage Employees";
		description = "Manage business employees.";
	} else if (tool === "ExitDataManagementTool") {
		title = "Exit Data Management";
		description = "Exit data management mode.";
	} else if (tool === "GetWorkflowSettingsTool") {
		title = "Workflow Settings";
		description = "Get workflow settings.";
	} else if (tool === "UpdateWorkflowSettingsTool") {
		title = "Update Workflow Settings";
		description = "Update workflow settings.";
	} else if (tool === "PromoteUserTool") {
		title = "Promote User";
		description = "Promote a user to a higher role.";
	} else if (tool === "DismissUserTool") {
		title = "Dismiss User";
		description = "Dismiss a user from the business.";
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						{icon}
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{title}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{description}
				</p>
				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-40">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>
			<div className="p-3 pt-0">
				<button
					onClick={handleExecute}
					disabled={isExecuted}
					className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>Execute {title}</span>
					<span className="material-icons-round text-lg">play_arrow</span>
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

import React from "react";
import { useNavigate } from "react-router-dom";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted }) => {
	const navigate = useNavigate();

	let title = "Owner Tool";
	let icon = "settings";
	let description = "Execute owner-level action.";
	let buttonText = "Execute";

	if (tool === "UpdateSettingsTool") {
		title = "Update Settings";
		icon = "settings";
		description = "Update the general settings for your business.";
		buttonText = "Update Settings";
	} else if (tool === "AddServiceTool") {
		title = "Add Service";
		icon = "add_box";
		description = "Add a new service offering to your business catalog.";
		buttonText = "Add Service";
	} else if (tool === "EditServiceTool") {
		title = "Edit Service";
		icon = "edit";
		description = "Edit an existing service in your business catalog.";
		buttonText = "Edit Service";
	} else if (tool === "DeleteServiceTool") {
		title = "Delete Service";
		icon = "delete";
		description = "Remove a service from your business catalog.";
		buttonText = "Delete Service";
	} else if (tool === "GetBillingStatusTool") {
		title = "Billing Status";
		icon = "receipt_long";
		description = "Check the current billing status of your account.";
		buttonText = "Check Status";
	} else if (tool === "ManageEmployeesTool") {
		title = "Manage Employees";
		icon = "group";
		description = "Manage your team members and their roles.";
		buttonText = "Manage Employees";
	} else if (tool === "ExitDataManagementTool") {
		title = "Exit Data Management";
		icon = "exit_to_app";
		description = "Exit the data management mode and return to normal operation.";
		buttonText = "Exit";
	} else if (tool === "GetWorkflowSettingsTool") {
		title = "Workflow Settings";
		icon = "schema";
		description = "View the current workflow settings for your business.";
		buttonText = "View Settings";
	} else if (tool === "UpdateWorkflowSettingsTool") {
		title = "Update Workflow Settings";
		icon = "edit_attributes";
		description = "Modify the workflow settings for your business.";
		buttonText = "Update Settings";
	} else if (tool === "PromoteUserTool") {
		title = "Promote User";
		icon = "person_add";
		description = "Promote a user to a higher role within your business.";
		buttonText = "Promote User";
	} else if (tool === "DismissUserTool") {
		title = "Dismiss User";
		icon = "person_remove";
		description = "Remove a user from your business.";
		buttonText = "Dismiss User";
	}

	const handleAction = () => {
		onExecute(tool, data);
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-blue-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-blue-600 dark:text-blue-500 text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						{icon}
					</span>
					<span className="text-xs font-bold text-blue-700 dark:text-blue-500 tracking-wide uppercase">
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
						<pre className="text-xs overflow-auto max-h-40 text-slate-600 dark:text-slate-400">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={handleAction}
					disabled={isExecuted}
					type="button"
					className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span className="material-icons-round text-lg">{isExecuted ? "check" : "play_arrow"}</span>
					<span>{isExecuted ? "Executed" : buttonText}</span>
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

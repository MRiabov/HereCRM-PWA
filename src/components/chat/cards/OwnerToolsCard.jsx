const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const getToolInfo = () => {
		switch (tool) {
			case "UpdateSettingsTool":
				return {
					icon: "settings",
					title: "Update Settings",
					description: "Update the application settings.",
					action: "Update Settings",
				};
			case "AddServiceTool":
				return {
					icon: "add_circle",
					title: "Add Service",
					description: "Add a new service to your offerings.",
					action: "Add Service",
				};
			case "EditServiceTool":
				return {
					icon: "edit",
					title: "Edit Service",
					description: "Modify an existing service.",
					action: "Edit Service",
				};
			case "DeleteServiceTool":
				return {
					icon: "delete",
					title: "Delete Service",
					description: "Remove a service from your offerings.",
					action: "Delete Service",
				};
			case "GetBillingStatusTool":
				return {
					icon: "receipt_long",
					title: "Billing Status",
					description: "Check current billing status.",
					action: "Check Status",
				};
			case "ManageEmployeesTool":
				return {
					icon: "group",
					title: "Manage Employees",
					description: "Manage employee accounts and roles.",
					action: "Manage Employees",
				};
			case "ExitDataManagementTool":
				return {
					icon: "exit_to_app",
					title: "Exit Data Management",
					description: "Exit data management mode.",
					action: "Exit",
				};
			case "GetWorkflowSettingsTool":
				return {
					icon: "account_tree",
					title: "Get Workflow Settings",
					description: "Retrieve current workflow configuration.",
					action: "Get Settings",
				};
			case "UpdateWorkflowSettingsTool":
				return {
					icon: "update",
					title: "Update Workflow Settings",
					description: "Update workflow configuration.",
					action: "Update Settings",
				};
			case "PromoteUserTool":
				return {
					icon: "arrow_upward",
					title: "Promote User",
					description: "Promote a user to a higher role.",
					action: "Promote User",
				};
			case "DismissUserTool":
				return {
					icon: "person_remove",
					title: "Dismiss User",
					description: "Remove a user from the system.",
					action: "Dismiss User",
				};
			default:
				return {
					icon: "build",
					title: tool.replace("Tool", ""),
					description: "Execute owner-level tool.",
					action: "Execute",
				};
		}
	};

	const { icon, title, description, action } = getToolInfo();

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						admin_panel_settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Owner Action
					</span>
				</div>
				{isExecuted && (
					<span className="material-icons-round text-green-500 text-sm">
						check_circle
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				<div className="flex items-center gap-3">
					<div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary">
						<span className="material-icons-round text-xl">{icon}</span>
					</div>
					<div>
						<h4 className="text-sm font-bold text-slate-800 dark:text-white">
							{title}
						</h4>
						<p className="text-xs text-slate-500 dark:text-slate-400">
							{description}
						</p>
					</div>
				</div>

				<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
					<div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
						Parameters
					</div>
					<pre className="text-xs text-slate-700 dark:text-slate-300 overflow-auto whitespace-pre-wrap max-h-40">
						{JSON.stringify(data, null, 2)}
					</pre>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full py-2.5 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
							: "bg-primary hover:bg-blue-600 text-white shadow-md active:scale-[0.98]"
					}`}
				>
					{isExecuted ? "Executed" : action}
					{!isExecuted && (
						<span className="material-icons-round text-sm">play_arrow</span>
					)}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

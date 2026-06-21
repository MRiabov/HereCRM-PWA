const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const getToolDescription = (toolName) => {
		switch (toolName) {
			case "UpdateSettingsTool":
				return "Update company settings and preferences.";
			case "AddServiceTool":
				return "Add a new service to your catalog.";
			case "EditServiceTool":
				return "Modify an existing service in your catalog.";
			case "DeleteServiceTool":
				return "Remove a service from your catalog.";
			case "GetBillingStatusTool":
				return "Check the current billing status and subscription details.";
			case "ManageEmployeesTool":
				return "Manage your team's access and roles.";
			case "ExitDataManagementTool":
				return "Export your customer and job data.";
			case "GetWorkflowSettingsTool":
				return "Review current workflow configurations.";
			case "UpdateWorkflowSettingsTool":
				return "Update your workflow configurations.";
			case "PromoteUserTool":
				return "Promote a user to a higher role.";
			case "DismissUserTool":
				return "Remove a user from your organization.";
			default:
				return "Execute owner-level administrative action.";
		}
	};

	const formatToolName = (toolName) => {
		return toolName.replace("Tool", "").replace(/([A-Z])/g, " $1").trim();
	};

	return (
		<div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-indigo-100 dark:border-indigo-900/30 mt-2">
			<div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 flex items-center gap-3 border-b border-indigo-100 dark:border-indigo-900/30">
				<div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
					<span className="material-icons-round text-lg">admin_panel_settings</span>
				</div>
				<h3 className="font-bold text-indigo-700 dark:text-indigo-400 text-sm tracking-tight">
					{formatToolName(tool)}
				</h3>
			</div>

			<div className="p-5">
				<p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
					{getToolDescription(tool)}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 mb-5">
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}

				<div className="space-y-2">
					<button
						type="button"
						onClick={() => onExecute?.(tool, data)}
						disabled={isExecuted}
						className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md ${
							isExecuted
								? "bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500 cursor-not-allowed"
								: "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-[0.98]"
						}`}
					>
						<span className="material-icons-round text-lg">
							{isExecuted ? "check_circle" : "play_arrow"}
						</span>
						{isExecuted ? "Executed" : `Execute ${formatToolName(tool)}`}
					</button>
				</div>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

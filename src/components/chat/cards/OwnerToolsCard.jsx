const TOOL_DESCRIPTIONS = {
	UpdateSettingsTool: "Update your business settings, such as company name, contact info, and business hours.",
	AddServiceTool: "Add a new service offering to your catalog, including name, description, and pricing.",
	EditServiceTool: "Modify the details of an existing service offering.",
	DeleteServiceTool: "Remove a service offering from your catalog.",
	GetBillingStatusTool: "View your current subscription status, billing cycle, and upcoming charges.",
	ManageEmployeesTool: "Add new employees, update their roles, or manage their access permissions.",
	ExitDataManagementTool: "Exit the data management mode and return to normal operation.",
	GetWorkflowSettingsTool: "View your current automated workflow configurations and triggers.",
	UpdateWorkflowSettingsTool: "Modify your automated workflow rules, such as notification triggers and default assignments.",
	PromoteUserTool: "Promote an existing employee to a higher role or grant them additional permissions.",
	DismissUserTool: "Remove an employee from your organization and revoke their access.",
};

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const toolName = tool.replace("Tool", "");
	const description = TOOL_DESCRIPTIONS[tool] || `Execute the ${toolName} action.`;

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-purple-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-600 dark:text-purple-400 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						admin_panel_settings
					</span>
					<span className="text-xs font-bold text-purple-700 dark:text-purple-400 tracking-wide uppercase">
						Owner Action: {toolName}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<div className="flex items-start gap-3">
					<div className="mt-1 bg-purple-100 dark:bg-purple-900/30 p-2 rounded-full">
						<span className="material-icons-round text-purple-600 dark:text-purple-400 text-xl">
							build_circle
						</span>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-text-main dark:text-text-dark-main">
							{toolName}
						</h3>
						<p className="text-sm text-text-secondary dark:text-text-dark-secondary mt-1 leading-relaxed">
							{description}
						</p>
					</div>
				</div>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 mt-3">
						<p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
							Parameters
						</p>
						<pre className="text-xs text-slate-700 dark:text-slate-300 overflow-auto max-h-40 whitespace-pre-wrap">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			{!isExecuted && (
				<div className="p-3 pt-0 border-t border-border-light dark:border-border-dark mt-2 pt-3">
					<button
						type="button"
						onClick={() => onExecute(tool, data)}
						className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg shadow-sm transition-colors duration-200 font-medium"
					>
						<span>Execute {toolName}</span>
						<span className="material-icons-round text-lg">play_arrow</span>
					</button>
				</div>
			)}
			{isExecuted && (
				<div className="p-3 pt-0 border-t border-border-light dark:border-border-dark mt-2 pt-3 flex justify-center">
					<span className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
						<span className="material-icons-round text-sm">check_circle</span>
						Action Executed
					</span>
				</div>
			)}
		</div>
	);
};

export default OwnerToolsCard;

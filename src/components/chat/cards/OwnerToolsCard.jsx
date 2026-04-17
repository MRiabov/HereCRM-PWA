const OwnerToolsCard = ({ tool, data, onExecute, isExecuted }) => {
	// Provide dedicated UI and descriptions for owner-level chat tools
	const getToolInfo = (toolName) => {
		switch (toolName) {
			case "UpdateSettingsTool":
				return {
					title: "Update Settings",
					description: "Modify company settings and configurations.",
					icon: <span className="material-icons-round text-sm">settings</span>,
				};
			case "ManageEmployeesTool":
				return {
					title: "Manage Employees",
					description: "View and manage employee access and roles.",
					icon: <span className="material-icons-round text-sm">people</span>,
				};
			case "AddServiceTool":
				return {
					title: "Add Service",
					description: "Create a new service offering for your business.",
					icon: <span className="material-icons-round text-sm">work</span>,
				};
			case "EditServiceTool":
				return {
					title: "Edit Service",
					description: "Modify an existing service offering.",
					icon: <span className="material-icons-round text-sm">edit</span>,
				};
			case "DeleteServiceTool":
				return {
					title: "Delete Service",
					description: "Remove a service from your offerings.",
					icon: <span className="material-icons-round text-sm">delete</span>,
				};
			case "GetBillingStatusTool":
				return {
					title: "Billing Status",
					description: "Check your current billing and subscription status.",
					icon: <span className="material-icons-round text-sm">credit_card</span>,
				};
			case "ExitDataManagementTool":
				return {
					title: "Exit Data Management",
					description: "Close data management mode.",
					icon: <span className="material-icons-round text-sm">close</span>,
				};
			case "GetWorkflowSettingsTool":
				return {
					title: "Workflow Settings",
					description: "View your current workflow automation settings.",
					icon: <span className="material-icons-round text-sm">account_tree</span>,
				};
			case "UpdateWorkflowSettingsTool":
				return {
					title: "Update Workflow",
					description: "Modify your workflow automation settings.",
					icon: <span className="material-icons-round text-sm">update</span>,
				};
			case "PromoteUserTool":
				return {
					title: "Promote User",
					description: "Elevate a user's role and permissions.",
					icon: <span className="material-icons-round text-sm">person_add</span>,
				};
			case "DismissUserTool":
				return {
					title: "Dismiss User",
					description: "Revoke a user's access or reduce their role.",
					icon: <span className="material-icons-round text-sm">person_remove</span>,
				};
			default:
				return {
					title: toolName.replace("Tool", ""),
					description: "Execute owner-level tool.",
					icon: <span className="material-icons-round text-sm">settings</span>,
				};
		}
	};

	const info = getToolInfo(tool);

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex items-center gap-2">
				<div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md">
					{info.icon}
				</div>
				<h3 className="font-semibold text-slate-800 dark:text-slate-200">
					{info.title}
				</h3>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{info.description}
				</p>
				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-32 text-slate-600 dark:text-slate-400">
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
					className={`w-full py-2.5 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
							: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>Executed</span>
					) : (
						<>
							<span>Execute {info.title}</span>
							<span className="material-icons-round text-sm">play_arrow</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

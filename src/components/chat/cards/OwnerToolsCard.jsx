import React from "react";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const getCardContent = () => {
		switch (tool) {
			case "UpdateSettingsTool":
				return {
					title: "Update Settings",
					icon: "settings",
					description: "Configure business settings and preferences.",
					buttonText: "Update Settings",
					bgColor: "bg-purple-50 dark:bg-purple-950/20",
					borderColor: "border-purple-100 dark:border-purple-900/30",
					iconBg: "bg-purple-500",
					textColor: "text-purple-700 dark:text-purple-400"
				};
			case "AddServiceTool":
				return {
					title: "Add Service",
					icon: "add_circle",
					description: "Add a new service offering to your business catalog.",
					buttonText: "Add Service",
					bgColor: "bg-green-50 dark:bg-green-950/20",
					borderColor: "border-green-100 dark:border-green-900/30",
					iconBg: "bg-green-500",
					textColor: "text-green-700 dark:text-green-400"
				};
			case "EditServiceTool":
				return {
					title: "Edit Service",
					icon: "edit",
					description: "Modify an existing service offering.",
					buttonText: "Edit Service",
					bgColor: "bg-blue-50 dark:bg-blue-950/20",
					borderColor: "border-blue-100 dark:border-blue-900/30",
					iconBg: "bg-blue-500",
					textColor: "text-blue-700 dark:text-blue-400"
				};
			case "DeleteServiceTool":
				return {
					title: "Delete Service",
					icon: "delete",
					description: "Remove a service offering from your catalog.",
					buttonText: "Delete Service",
					bgColor: "bg-red-50 dark:bg-red-950/20",
					borderColor: "border-red-100 dark:border-red-900/30",
					iconBg: "bg-red-500",
					textColor: "text-red-700 dark:text-red-400"
				};
			case "GetBillingStatusTool":
				return {
					title: "Billing Status",
					icon: "receipt",
					description: "View current billing status and active subscriptions.",
					buttonText: "Check Billing",
					bgColor: "bg-teal-50 dark:bg-teal-950/20",
					borderColor: "border-teal-100 dark:border-teal-900/30",
					iconBg: "bg-teal-500",
					textColor: "text-teal-700 dark:text-teal-400"
				};
			case "ManageEmployeesTool":
				return {
					title: "Manage Employees",
					icon: "people",
					description: "Manage your team members and their roles.",
					buttonText: "Manage Team",
					bgColor: "bg-indigo-50 dark:bg-indigo-950/20",
					borderColor: "border-indigo-100 dark:border-indigo-900/30",
					iconBg: "bg-indigo-500",
					textColor: "text-indigo-700 dark:text-indigo-400"
				};
			case "ExitDataManagementTool":
				return {
					title: "Data Management",
					icon: "exit_to_app",
					description: "Exit the data management mode and return to normal operation.",
					buttonText: "Exit Data Management",
					bgColor: "bg-gray-50 dark:bg-gray-950/20",
					borderColor: "border-gray-100 dark:border-gray-900/30",
					iconBg: "bg-gray-500",
					textColor: "text-gray-700 dark:text-gray-400"
				};
			case "GetWorkflowSettingsTool":
				return {
					title: "Workflow Settings",
					icon: "schema",
					description: "View current automated workflow configurations.",
					buttonText: "View Workflows",
					bgColor: "bg-cyan-50 dark:bg-cyan-950/20",
					borderColor: "border-cyan-100 dark:border-cyan-900/30",
					iconBg: "bg-cyan-500",
					textColor: "text-cyan-700 dark:text-cyan-400"
				};
			case "UpdateWorkflowSettingsTool":
				return {
					title: "Update Workflows",
					icon: "update",
					description: "Modify your automated workflow configurations.",
					buttonText: "Update Workflows",
					bgColor: "bg-blue-50 dark:bg-blue-950/20",
					borderColor: "border-blue-100 dark:border-blue-900/30",
					iconBg: "bg-blue-500",
					textColor: "text-blue-700 dark:text-blue-400"
				};
			case "PromoteUserTool":
				return {
					title: "Promote User",
					icon: "upgrade",
					description: "Elevate a team member's role and permissions.",
					buttonText: "Promote User",
					bgColor: "bg-amber-50 dark:bg-amber-950/20",
					borderColor: "border-amber-100 dark:border-amber-900/30",
					iconBg: "bg-amber-500",
					textColor: "text-amber-700 dark:text-amber-400"
				};
			case "DismissUserTool":
				return {
					title: "Dismiss User",
					icon: "person_remove",
					description: "Remove a team member from the business.",
					buttonText: "Dismiss User",
					bgColor: "bg-red-50 dark:bg-red-950/20",
					borderColor: "border-red-100 dark:border-red-900/30",
					iconBg: "bg-red-500",
					textColor: "text-red-700 dark:text-red-400"
				};
			default:
				return {
					title: "Owner Action",
					icon: "admin_panel_settings",
					description: "Execute an owner-level administrative action.",
					buttonText: "Execute Action",
					bgColor: "bg-gray-50 dark:bg-gray-950/20",
					borderColor: "border-gray-100 dark:border-gray-900/30",
					iconBg: "bg-gray-800",
					textColor: "text-gray-800 dark:text-gray-200"
				};
		}
	};

	const content = getCardContent();

	return (
		<div className={`w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border ${content.borderColor} mt-2`}>
			<div className={`p-4 ${content.bgColor} flex items-center gap-3 border-b ${content.borderColor}`}>
				<div className={`w-8 h-8 rounded-lg ${content.iconBg} flex items-center justify-center text-white`}>
					<span className="material-icons-round text-lg">{content.icon}</span>
				</div>
				<h3 className={`font-bold ${content.textColor} text-sm tracking-tight`}>
					{content.title}
				</h3>
			</div>
			<div className="p-5">
				<p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
					{content.description}
				</p>
				<div className="space-y-2">
					<button
						onClick={() => onExecute && onExecute(tool, data)}
						disabled={isExecuted}
						className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md ${
							isExecuted
								? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-500 shadow-none"
								: "bg-primary text-white active:scale-[0.98] hover:bg-blue-600"
						}`}
					>
						<span className="material-icons-round text-lg">
							{isExecuted ? "check_circle" : "play_arrow"}
						</span>
						{isExecuted ? "Executed" : content.buttonText}
					</button>
				</div>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

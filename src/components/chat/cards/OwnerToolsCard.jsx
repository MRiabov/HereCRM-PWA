import React from "react";
import { Settings, Users, Wrench, CreditCard, LogOut, ArrowUpCircle, XCircle } from "lucide-react";

const OwnerToolsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const getToolInfo = () => {
		switch (tool) {
			case "UpdateSettingsTool":
				return {
					title: "Update Settings",
					icon: <Settings className="w-5 h-5 text-indigo-500" />,
					color: "bg-indigo-50 text-indigo-700 border-indigo-200",
					description: "Update the core settings and configuration for the business."
				};
			case "AddServiceTool":
				return {
					title: "Add Service",
					icon: <Wrench className="w-5 h-5 text-emerald-500" />,
					color: "bg-emerald-50 text-emerald-700 border-emerald-200",
					description: "Add a new service to the business catalog."
				};
			case "EditServiceTool":
				return {
					title: "Edit Service",
					icon: <Wrench className="w-5 h-5 text-amber-500" />,
					color: "bg-amber-50 text-amber-700 border-amber-200",
					description: "Modify an existing service in the catalog."
				};
			case "DeleteServiceTool":
				return {
					title: "Delete Service",
					icon: <Wrench className="w-5 h-5 text-red-500" />,
					color: "bg-red-50 text-red-700 border-red-200",
					description: "Remove a service from the catalog permanently."
				};
			case "GetBillingStatusTool":
				return {
					title: "Billing Status",
					icon: <CreditCard className="w-5 h-5 text-blue-500" />,
					color: "bg-blue-50 text-blue-700 border-blue-200",
					description: "View the current subscription and billing status."
				};
			case "ManageEmployeesTool":
				return {
					title: "Manage Employees",
					icon: <Users className="w-5 h-5 text-violet-500" />,
					color: "bg-violet-50 text-violet-700 border-violet-200",
					description: "Manage employee accounts, roles, and permissions."
				};
			case "ExitDataManagementTool":
				return {
					title: "Exit Data Management",
					icon: <LogOut className="w-5 h-5 text-slate-500" />,
					color: "bg-slate-50 text-slate-700 border-slate-200",
					description: "Exit the data management or onboarding flow."
				};
			case "GetWorkflowSettingsTool":
				return {
					title: "View Workflow Settings",
					icon: <Settings className="w-5 h-5 text-cyan-500" />,
					color: "bg-cyan-50 text-cyan-700 border-cyan-200",
					description: "View current workflow automation settings."
				};
			case "UpdateWorkflowSettingsTool":
				return {
					title: "Update Workflow Settings",
					icon: <Settings className="w-5 h-5 text-teal-500" />,
					color: "bg-teal-50 text-teal-700 border-teal-200",
					description: "Update workflow automation settings and rules."
				};
			case "PromoteUserTool":
				return {
					title: "Promote User",
					icon: <ArrowUpCircle className="w-5 h-5 text-green-500" />,
					color: "bg-green-50 text-green-700 border-green-200",
					description: "Promote an employee to a higher role or manager."
				};
			case "DismissUserTool":
				return {
					title: "Dismiss User",
					icon: <XCircle className="w-5 h-5 text-rose-500" />,
					color: "bg-rose-50 text-rose-700 border-rose-200",
					description: "Remove an employee from the business."
				};
			default:
				return {
					title: tool.replace("Tool", ""),
					icon: <Settings className="w-5 h-5 text-gray-500" />,
					color: "bg-gray-50 text-gray-700 border-gray-200",
					description: "Execute business owner action."
				};
		}
	};

	const { title, icon, color, description } = getToolInfo();

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`px-4 py-3 border-b flex items-center gap-3 ${color}`}>
				<div className="p-1.5 bg-white/60 dark:bg-black/20 rounded-lg shadow-sm">
					{icon}
				</div>
				<h3 className="font-bold text-sm tracking-tight">{title}</h3>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					{description}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<div className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Parameters</div>
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300 font-mono">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed"
							: "bg-primary hover:bg-blue-600 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span className="material-icons-round text-sm">check_circle</span>
							<span>Executed</span>
						</>
					) : (
						<>
							<span>Confirm & Execute</span>
							<span className="material-icons-round text-sm">arrow_forward</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default OwnerToolsCard;

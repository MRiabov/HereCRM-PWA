import React from "react";

const ManageEmployeesCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isAction = tool === "PromoteUserTool" || tool === "DismissUserTool";
	const isPromote = tool === "PromoteUserTool";
	const isDismiss = tool === "DismissUserTool";

	const getTitle = () => {
		if (isPromote) return "Promote Employee";
		if (isDismiss) return "Dismiss Employee";
		return "Manage Employees";
	};

	const getIcon = () => {
		if (isPromote) return "upgrade";
		if (isDismiss) return "person_remove";
		return "people";
	};

	const getColor = () => {
		if (isPromote) return "green";
		if (isDismiss) return "red";
		return "blue";
	};

	const color = getColor();

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center bg-gradient-to-r ${
				color === "red"
					? "from-red-50 to-white dark:from-red-900/20 dark:to-slate-800/50"
					: color === "green"
						? "from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50"
						: "from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800/50"
			}`}>
				<div className="flex items-center gap-2">
					<span className={`material-icons-round text-sm p-1 rounded-md ${
						color === "red"
							? "text-red-500 bg-red-100 dark:bg-red-900/30"
							: color === "green"
								? "text-green-500 bg-green-100 dark:bg-green-900/30"
								: "text-blue-500 bg-blue-100 dark:bg-blue-900/30"
					}`}>
						{getIcon()}
					</span>
					<span className={`text-xs font-bold tracking-wide uppercase ${
						color === "red"
							? "text-red-500"
							: color === "green"
								? "text-green-500"
								: "text-blue-500"
					}`}>
						{getTitle()}
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						{isAction ? "Confirmed" : "Sent"}
					</span>
				)}
			</div>

			<div className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				{isAction ? (
					<div className="text-center py-4">
						<p className="text-slate-600 dark:text-slate-300 mb-2">
							{isPromote
								? "Are you sure you want to promote this employee to Manager?"
								: "Are you sure you want to dismiss this employee?"}
						</p>
						<div className={`p-3 rounded-lg border inline-block ${
							isDismiss
								? "bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30"
								: "bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/30"
						}`}>
							<p className={`font-bold ${
								isDismiss ? "text-red-700 dark:text-red-400" : "text-green-700 dark:text-green-400"
							}`}>
								{data?.name || data?.employee_name || `Employee ID: ${data?.employee_id || data?.user_id}`}
							</p>
							{data?.role && (
								<p className="text-xs text-slate-500 mt-1 uppercase tracking-wide">
									Current Role: {data.role}
								</p>
							)}
						</div>
						{isDismiss && (
							<p className="text-xs text-red-500 mt-3 font-medium flex items-center justify-center gap-1">
								<span className="material-icons-round text-[14px]">warning</span>
								This action cannot be undone.
							</p>
						)}
					</div>
				) : (
					<div className="text-center py-6">
						<div className="flex justify-center -space-x-3 mb-4">
							{[1, 2, 3].map((i) => (
								<div key={i} className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 dark:text-slate-400">
									{String.fromCharCode(64 + i)}
								</div>
							))}
							<div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400">
								+
							</div>
						</div>
						<p className="text-sm text-slate-600 dark:text-slate-300">
							View and manage your team members, roles, and permissions.
						</p>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDismiss
								? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
								: isPromote
									? "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>{isAction ? "Confirmed" : "Executed"}</span>
					) : (
						<>
							<span>
								{isPromote
									? "Confirm Promotion"
									: isDismiss
										? "Confirm Dismissal"
										: "View Employees"}
							</span>
							<span className="material-icons-round text-lg">
								{isDismiss ? "person_remove" : "arrow_forward"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageEmployeesCard;

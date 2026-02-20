import React from "react";

const ManageEmployeesCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isPromote = tool === "PromoteUserTool";
	const isDismiss = tool === "DismissUserTool";
	const isList = tool === "ManageEmployeesTool";

	const employees = Array.isArray(data?.employees) ? data.employees : [];
	const targetUser = data?.user || data?.employee || {};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-500 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						{isDismiss ? "person_remove" : isPromote ? "upgrade" : "people"}
					</span>
					<span className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-wide uppercase">
						{isDismiss
							? "Dismiss Employee"
							: isPromote
								? "Promote Employee"
								: "Team Management"}
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{isList ? (
					<div className="space-y-2">
						<p className="text-sm text-slate-600 dark:text-slate-400">
							Current Team Members:
						</p>
						{employees.length > 0 ? (
							employees.map((emp) => (
								<div
									key={emp.id}
									className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700"
								>
									<div className="flex items-center gap-3">
										<div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-xs">
											{emp.name
												? emp.name
														.split(" ")
														.map((n) => n[0])
														.join("")
														.toUpperCase()
														.slice(0, 2)
												: "U"}
										</div>
										<div>
											<p className="text-sm font-semibold text-slate-800 dark:text-white">
												{emp.name || "Unknown"}
											</p>
											<p className="text-xs text-slate-500">{emp.role}</p>
										</div>
									</div>
									{/* Actions could be added here later */}
								</div>
							))
						) : (
							<p className="text-sm text-slate-500 italic">
								No employees found.
							</p>
						)}
					</div>
				) : (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700 text-center">
						<div className="w-12 h-12 mx-auto rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold text-lg mb-2">
							{targetUser.name
								? targetUser.name
										.split(" ")
										.map((n) => n[0])
										.join("")
										.toUpperCase()
										.slice(0, 2)
								: "?"}
						</div>
						<h3 className="text-lg font-bold text-slate-800 dark:text-white">
							{targetUser.name || "Unknown User"}
						</h3>
						<p className="text-sm text-slate-500 mb-4">
							{targetUser.email || targetUser.role}
						</p>
						<p className="text-sm text-slate-600 dark:text-slate-300">
							{isPromote
								? "Are you sure you want to promote this user to Manager?"
								: "Are you sure you want to dismiss this user from the business?"}
						</p>
					</div>
				)}
			</div>
			{!isList && (
				<div className="p-3 pt-0">
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, data)}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: isDismiss
									? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-purple-500 hover:bg-purple-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>Confirmed</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>{isDismiss ? "Confirm Dismissal" : "Promote User"}</span>
								<span className="material-icons-round text-lg">
									{isDismiss ? "person_remove" : "upgrade"}
								</span>
							</>
						)}
					</button>
				</div>
			)}
		</div>
	);
};

export default ManageEmployeesCard;

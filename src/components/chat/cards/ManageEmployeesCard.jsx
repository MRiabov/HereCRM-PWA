import React from "react";

const ManageEmployeesCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isManage = tool === "ManageEmployeesTool";
	const isPromote = tool === "PromoteUserTool";
	const isDismiss = tool === "DismissUserTool";

	// For manage: data.employees is array
	// For promote/dismiss: data has user info (id, name, etc.)

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						badge
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isManage
							? "Team Management"
							: isPromote
								? "Promote User"
								: "Dismiss User"}
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Done <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				{isManage ? (
					<div className="space-y-2">
						<p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
							Active Employees
						</p>
						{data?.employees && data.employees.length > 0 ? (
							data.employees.map((emp) => (
								<div
									key={emp.id}
									className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
								>
									<div className="flex items-center gap-3">
										<div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-slate-500 dark:text-slate-300 text-xs font-bold">
											{emp.name
												? emp.name.substring(0, 2).toUpperCase()
												: "??"}
										</div>
										<div>
											<p className="text-sm font-medium text-slate-800 dark:text-white">
												{emp.name || "Unnamed"}
											</p>
											<p className="text-[10px] text-slate-500 uppercase">
												{emp.role}
											</p>
										</div>
									</div>
									<div className="flex gap-1">
										<button
											onClick={() =>
												onExecute("PromoteUserTool", { user_id: emp.id })
											}
											disabled={isExecuted || emp.role === "OWNER"}
											className="p-1 text-slate-400 hover:text-green-500 disabled:opacity-50"
											title="Promote"
										>
											<span className="material-icons-round text-lg">
												arrow_upward
											</span>
										</button>
										<button
											onClick={() =>
												onExecute("DismissUserTool", { user_id: emp.id })
											}
											disabled={isExecuted || emp.role === "OWNER"}
											className="p-1 text-slate-400 hover:text-red-500 disabled:opacity-50"
											title="Dismiss"
										>
											<span className="material-icons-round text-lg">
												person_remove
											</span>
										</button>
									</div>
								</div>
							))
						) : (
							<p className="text-sm text-slate-500 italic">
								No employees found.
							</p>
						)}
					</div>
				) : (
					<div className="flex flex-col items-center text-center space-y-3">
						<div
							className={`w-12 h-12 rounded-full flex items-center justify-center ${
								isPromote
									? "bg-green-100 text-green-600"
									: "bg-red-100 text-red-600"
							}`}
						>
							<span className="material-icons-round text-2xl">
								{isPromote ? "verified_user" : "warning"}
							</span>
						</div>
						<div>
							<p className="text-sm text-slate-600 dark:text-slate-400">
								{isPromote
									? "You are about to promote:"
									: "You are about to remove:"}
							</p>
							<p className="text-lg font-bold text-slate-900 dark:text-white mt-1">
								{data?.name || "Unknown User"}
							</p>
							{data?.role && (
								<p className="text-xs text-slate-500 uppercase mt-0.5">
									Current Role: {data.role}
								</p>
							)}
						</div>
					</div>
				)}
			</div>

			{!isManage && (
				<div className="p-3 pt-0">
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, data)}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: isPromote
									? "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>{isPromote ? "Promoted" : "Removed"}</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>{isPromote ? "Confirm Promotion" : "Confirm Removal"}</span>
								<span className="material-icons-round text-lg">
									{isPromote ? "arrow_upward" : "delete_forever"}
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

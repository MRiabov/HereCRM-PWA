const ManageEmployeesCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isPromote = tool === "PromoteUserTool";
	const isDismiss = tool === "DismissUserTool";
	const isManage = tool === "ManageEmployeesTool";

	const getTitle = () => {
		if (isPromote) return "Promote Employee";
		if (isDismiss) return "Dismiss Employee";
		return "Manage Employees";
	};

	const user = isManage ? null : data;
	const users = isManage && Array.isArray(data) ? data : [];

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						people
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{isManage ? (
					<div className="space-y-2">
						<p className="text-sm text-slate-500 mb-2">Current Team Members:</p>
						{users.length > 0 ? (
							users.map((u) => (
								<div
									key={u.id}
									className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700"
								>
									<div className="flex items-center gap-3">
										<div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
											<span className="material-icons-round text-sm">
												person
											</span>
										</div>
										<div>
											<p className="text-sm font-semibold text-slate-800 dark:text-white">
												{u.name || "Unknown User"}
											</p>
											<p className="text-xs text-slate-500">{u.role}</p>
										</div>
									</div>
									{/* Could add quick actions here if needed, but tool execution usually targets one user via ID */}
								</div>
							))
						) : (
							<p className="text-sm text-slate-400 italic">
								No employees found.
							</p>
						)}
					</div>
				) : (
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
							<span className="material-icons-round text-2xl">person</span>
						</div>
						<div className="flex-1">
							<h3 className="text-base font-bold text-slate-800 dark:text-white">
								{user?.name || "Unknown User"}
							</h3>
							<p className="text-sm text-slate-500">{user?.email}</p>
							<div className="mt-2 flex gap-2">
								<span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
									Current Role: {user?.role || "EMPLOYEE"}
								</span>
							</div>

							{isPromote && (
								<div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 text-sm rounded-lg border border-blue-100 dark:border-blue-800">
									Promoting this user will give them access to all management
									features.
								</div>
							)}

							{isDismiss && (
								<div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 text-sm rounded-lg border border-red-100 dark:border-red-800">
									Warning: This will revoke all access for this user
									immediately.
								</div>
							)}
						</div>
					</div>
				)}
			</div>

			{!isManage && (
				<div className="p-3 pt-0">
					<button
						type="button"
						disabled={isExecuted}
						onClick={() =>
							onExecute(tool, {
								user_id: user?.id,
								role: isPromote ? "MANAGER" : undefined,
							})
						}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: isDismiss
									? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>{isDismiss ? "Dismissed" : "Promoted"}</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>
									{isDismiss ? "Confirm Dismissal" : "Confirm Promotion"}
								</span>
								<span className="material-icons-round text-lg">
									{isDismiss ? "person_remove" : "verified_user"}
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

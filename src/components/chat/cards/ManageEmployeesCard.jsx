import React from "react";

const ManageEmployeesCard = ({ tool, data, onExecute, isExecuted }) => {
	const handleExecute = () => {
		onExecute(tool, data);
	};

	if (tool === "PromoteUserTool" || tool === "DismissUserTool") {
		const isPromote = tool === "PromoteUserTool";
		const action = isPromote ? "promote" : "dismiss";

		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="p-4 space-y-3">
					<h3 className={`font-bold ${isPromote ? "text-blue-500" : "text-red-500"}`}>
						{isPromote ? "Promote User?" : "Dismiss User?"}
					</h3>
					<p className="text-sm text-slate-600 dark:text-slate-400">
						Are you sure you want to {action} user:{" "}
						<strong>{data?.name || data?.email || "Unknown User"}</strong>?
					</p>
					{!isExecuted && (
						<button
							onClick={handleExecute}
							className={`w-full ${isPromote ? "bg-blue-500 hover:bg-blue-600" : "bg-red-500 hover:bg-red-600"} text-white font-semibold py-2 px-4 rounded-lg`}
						>
							Confirm {isPromote ? "Promotion" : "Dismissal"}
						</button>
					)}
				</div>
			</div>
		);
	}

	// ManageEmployeesTool
	const employees = data?.employees || [];

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						badge
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Manage Employees
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				{employees.length === 0 ? (
					<p className="text-sm text-slate-500 italic">No employees found.</p>
				) : (
					<ul className="space-y-2">
						{employees.map((emp, index) => (
							<li key={index} className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-100 dark:border-slate-700">
								<span className="text-sm font-medium">{emp.name || emp.email}</span>
								<span className="text-xs text-slate-500">{emp.role}</span>
							</li>
						))}
					</ul>
				)}
			</div>
			{!isExecuted && (
				<div className="p-3 pt-0">
					<button
						onClick={handleExecute}
						className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Refresh List</span>
						<span className="material-icons-round text-lg">refresh</span>
					</button>
				</div>
			)}
		</div>
	);
};

export default ManageEmployeesCard;

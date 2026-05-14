import React, { useEffect, useState } from "react";
import { api } from "../../../services/api";

const ManageEmployeesCard = ({
	tool,
	data: _data,
	onExecute,
	isExecuted: _isExecuted = false,
}) => {
	const [employees, setEmployees] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		loadEmployees();
		// biome-ignore lint/correctness/useExhaustiveDependencies: loadEmployees is stable
	}, []);

	const loadEmployees = async () => {
		try {
			const list = await api.listEmployees();
			setEmployees(list);
		} catch (_err) {
			setError("Failed to load employees");
		} finally {
			setLoading(false);
		}
	};

	const handleRoleChange = async (employeeId, newRole) => {
		try {
			await api.updateEmployeeRole(employeeId, newRole);
			loadEmployees();
			// If this was triggered by Promote/Dismiss tool, execute callback
			if (
				(tool === "PromoteUserTool" && newRole === "manager") ||
				(tool === "DismissUserTool" && newRole === "employee") // Assuming dismiss means remove access or demote? The tool name suggests firing.
			) {
				onExecute(tool, { employeeId, role: newRole });
			}
		} catch (_err) {
			setError("Failed to update role");
		}
	};

	if (loading) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card p-4 animate-pulse">
				<div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
				<div className="space-y-3">
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-blue-600 text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						badge
					</span>
					<span className="text-xs font-bold text-blue-600 tracking-wide uppercase">
						Manage Employees
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 rounded text-xs">
						{error}
					</div>
				)}

				<div className="space-y-3">
					{employees.length === 0 && (
						<p className="text-sm text-slate-500 text-center italic">
							No employees found.
						</p>
					)}
					{employees.map((emp) => (
						<div
							key={emp.id}
							className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg border border-slate-100 dark:border-slate-700"
						>
							<div className="flex items-center gap-3">
								<div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs">
									{emp.first_name ? emp.first_name[0] : "E"}
								</div>
								<div>
									<p className="text-sm font-semibold text-slate-800 dark:text-white">
										{emp.first_name} {emp.last_name}
									</p>
									<p className="text-xs text-slate-500 dark:text-slate-400">
										{emp.role}
									</p>
								</div>
							</div>
							<div className="flex items-center gap-1">
								{emp.role === "employee" && (
									<button
										type="button"
										onClick={() => handleRoleChange(emp.id, "manager")}
										className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 px-2 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
										title="Promote to Manager"
									>
										Promote
									</button>
								)}
								{emp.role === "manager" && (
									<button
										type="button"
										onClick={() => handleRoleChange(emp.id, "employee")}
										className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 px-2 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
										title="Demote to Employee"
									>
										Demote
									</button>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ManageEmployeesCard;

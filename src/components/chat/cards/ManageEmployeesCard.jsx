import React from "react";

const ManageEmployeesCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isList = tool === "ManageEmployeesTool";
    const isPromote = tool === "PromoteUserTool";
    const isDismiss = tool === "DismissUserTool";

    const employees = data?.employees || (Array.isArray(data) ? data : []);
    const targetUser = data?.user || data;

    const handleExecute = () => {
        // For Promote/Dismiss, we execute with the target user data
        onExecute(tool, targetUser);
    };

    const getTitle = () => {
        if (isList) return "Team Members";
        if (isPromote) return "Promote Employee";
        if (isDismiss) return "Remove Employee";
        return "Employee Management";
    };

    const getIcon = () => {
        if (isList) return "groups";
        if (isPromote) return "verified_user";
        if (isDismiss) return "person_remove";
        return "person";
    };

    const getColorClass = () => {
        if (isDismiss) return "text-red-500 bg-red-100 dark:bg-red-900/30";
        if (isPromote) return "text-green-500 bg-green-100 dark:bg-green-900/30";
        return "text-blue-500 bg-blue-100 dark:bg-blue-900/30";
    };

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className={`material-icons-round text-sm p-1 rounded-md ${getColorClass()}`}>
						{getIcon()}
					</span>
					<span className="text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>

            <div className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                {isList ? (
                    <div className="space-y-3">
                        {employees.length === 0 ? (
                            <p className="text-sm text-slate-500 italic text-center">No employees found.</p>
                        ) : (
                            employees.map((emp, idx) => {
                                if (!emp) return null;
                                return (
                                    <div key={emp.id || idx} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs">
                                                {(emp.name || "U").charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800 dark:text-white">{emp.name || "Unknown User"}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{emp.phone || emp.email}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                                            {emp.role || "Member"}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                    </div>
                ) : (
                    <div className="text-center py-2">
                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            {isPromote
                                ? "Are you sure you want to promote this user to Manager?"
                                : "Are you sure you want to remove this user from the business?"}
                        </p>
                        <div className="flex flex-col items-center gap-1 mb-4">
                             <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 text-xl font-bold mb-1">
                                {(targetUser?.name || "U").charAt(0)}
                            </div>
                            <div className="font-bold text-lg text-slate-800 dark:text-white">
                                {targetUser?.name || "Unknown User"}
                            </div>
                            <div className="text-slate-500 dark:text-slate-400 text-sm">
                                {targetUser?.phone || targetUser?.email}
                            </div>
                        </div>
                        {isPromote && (
                            <p className="text-xs text-slate-500 bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded text-left border border-yellow-100 dark:border-yellow-900/30">
                                <span className="font-bold">Note:</span> Managers can assign jobs, view schedules, and manage customers. They cannot access billing.
                            </p>
                        )}
                        {isDismiss && (
                             <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded text-left border border-red-100 dark:border-red-900/30">
                                <span className="font-bold">Warning:</span> This action is irreversible. The user will lose access immediately.
                            </p>
                        )}
                    </div>
                )}
			</div>

            {!isList && (
                <div className="p-3 pt-0">
                    <button
                        disabled={isExecuted}
                        onClick={handleExecute}
                        className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                            isExecuted
                                ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
                                : isDismiss
                                    ? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg"
                                    : "bg-green-500 hover:bg-green-600 text-white hover:shadow-lg"
                        }`}
                    >
                        {isExecuted ? (
                            <>
                                <span>{isPromote ? "Promoted" : "Dismissed"}</span>
                                <span className="material-icons-round text-lg">check_circle</span>
                            </>
                        ) : (
                            <>
                                <span>{isPromote ? "Confirm Promotion" : "Confirm Removal"}</span>
                                <span className="material-icons-round text-lg">{isDismiss ? "person_remove" : "verified_user"}</span>
                            </>
                        )}
                    </button>
                </div>
            )}
		</div>
	);
};

export default ManageEmployeesCard;

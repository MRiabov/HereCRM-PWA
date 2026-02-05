import React from "react";

const UpdateSettingsCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	// Format key to human readable string
	const formatKey = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/([A-Z])/g, " $1")
			.replace(/\w\S*/g, (txt) => {
				return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
			});
	};

	// Format value for display
	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? "Enabled" : "Disabled";
		}
		if (value === null || value === undefined) {
			return "Not Set";
		}
		if (typeof value === "object") {
			return JSON.stringify(value);
		}
		return String(value);
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isExecuted ? "Settings Updated" : "Update Settings"}
					</span>
				</div>
			</div>
			<div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{isExecuted
						? "The following settings have been updated:"
						: "Please confirm the following setting updates:"}
				</p>

				<div className="space-y-2">
					{Object.entries(data || {}).map(([key, value]) => (
						<div
							key={key}
							className="flex justify-between items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
						>
							<span className="text-sm font-medium text-slate-700 dark:text-slate-300">
								{formatKey(key)}
							</span>
							<span className="text-sm font-semibold text-slate-900 dark:text-white text-right max-w-[60%] truncate">
								{formatValue(value)}
							</span>
						</div>
					))}
					{(!data || Object.keys(data).length === 0) && (
						<div className="text-sm text-slate-500 italic text-center py-2">
							No settings changes provided.
						</div>
					)}
				</div>
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || !data || Object.keys(data).length === 0}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || !data || Object.keys(data).length === 0
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Updated</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Confirm Update</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

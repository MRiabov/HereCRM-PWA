import React from "react";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	// Helper to format keys: snake_case/camelCase -> Title Case
	const formatKey = (key) => {
		if (!key) return "";
		return key
			// separate camelCase: "camelCase" -> "camel Case"
			.replace(/([a-z])([A-Z])/g, "$1 $2")
			// replace underscores: "snake_case" -> "snake case"
			.replace(/_/g, " ")
			// Capitalize first letter of each word
			.replace(/\b\w/g, (c) => c.toUpperCase());
	};

	// Helper to format values
	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? "Enabled" : "Disabled";
		}
		return String(value);
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-xl">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{tool === "UpdateWorkflowSettingsTool"
							? "Update Workflow"
							: "Update Settings"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-3 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{data && Object.keys(data).length > 0 ? (
					Object.entries(data).map(([key, value]) => (
						<div
							key={key}
							className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0"
						>
							<span className="text-sm font-medium text-slate-600 dark:text-slate-300">
								{formatKey(key)}
							</span>
							<span
								className={`text-sm font-semibold ${
									typeof value === "boolean"
										? value
											? "text-green-600 dark:text-green-400"
											: "text-slate-400"
										: "text-slate-800 dark:text-white"
								}`}
							>
								{formatValue(value)}
							</span>
						</div>
					))
				) : (
					<p className="text-sm text-slate-500 italic">No settings to update.</p>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Settings Updated</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Confirm Updates</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

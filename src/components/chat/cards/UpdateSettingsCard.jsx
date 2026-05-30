import React from "react";

const UpdateSettingsCard = ({
	tool = "UpdateSettingsTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	// Extract the settings object. It might be directly in data, or under 'settings' or 'updates' key.
	const settings = data?.settings || data?.updates || data || {};

	// Helper to format key names (e.g., "marketing_enabled" -> "Marketing Enabled")
	const formatKey = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/([A-Z])/g, " $1")
			.replace(/^./, (str) => str.toUpperCase());
	};

	// Helper to format values
	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? (
				<span className="text-green-600 font-bold">Enabled</span>
			) : (
				<span className="text-red-500 font-bold">Disabled</span>
			);
		}
		if (typeof value === "object" && value !== null) {
			return <pre className="text-xs">{JSON.stringify(value, null, 2)}</pre>;
		}
		return String(value);
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{tool === "UpdateWorkflowSettingsTool" ? "Workflow Update" : "Settings Update"}
					</span>
				</div>
			</div>

			<div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<p className="text-sm text-slate-600 dark:text-slate-400">
					The following settings will be updated:
				</p>
				<div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
					{Object.entries(settings).map(([key, value], index) => (
						<div
							key={key}
							className={`flex items-center justify-between p-3 ${
								index !== Object.keys(settings).length - 1
									? "border-b border-slate-100 dark:border-slate-700"
									: ""
							}`}
						>
							<span className="text-sm font-medium text-slate-700 dark:text-slate-300">
								{formatKey(key)}
							</span>
							<span className="text-sm text-slate-600 dark:text-slate-400 font-mono">
								{formatValue(value)}
							</span>
						</div>
					))}
					{Object.keys(settings).length === 0 && (
						<div className="p-3 text-center text-slate-500 text-sm italic">
							No settings specified.
						</div>
					)}
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || Object.keys(settings).length === 0}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || Object.keys(settings).length === 0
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

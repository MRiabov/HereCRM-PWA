import React from "react";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const formatKey = (key) => {
		if (!key) return "";
		// Handle snake_case and camelCase
		return key
			.replace(/_/g, " ") // snake_case -> space
			.replace(/([a-z])([A-Z])/g, "$1 $2") // camelCase -> space
			.replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
	};

	const formatValue = (value) => {
		if (value === true) return "Enabled";
		if (value === false) return "Disabled";
		return value;
	};

	// Determine if we are dealing with a single setting update (UpdateSettingsTool)
	// or multiple settings (UpdateWorkflowSettingsTool)
	let settings = [];

	if (tool === "UpdateSettingsTool") {
		if (data?.setting_key) {
			settings.push({
				key: data.setting_key,
				value: data.setting_value,
			});
		}
	} else {
		// UpdateWorkflowSettingsTool or others where data keys are the settings
		if (data) {
			Object.entries(data).forEach(([key, value]) => {
				settings.push({ key, value });
			});
		}
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isExecuted ? "Settings Updated" : "Update Settings"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{isExecuted
						? "The following settings have been updated:"
						: "Please confirm the following setting updates:"}
				</p>

				<div className="space-y-2">
					{settings.map((setting, index) => (
						<div
							key={index}
							className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700"
						>
							<span className="text-sm font-medium text-slate-600 dark:text-slate-400">
								{formatKey(setting.key)}
							</span>
							<span
								className={`text-sm font-semibold ${
									setting.value === true
										? "text-green-600 dark:text-green-400"
										: setting.value === false
											? "text-red-500 dark:text-red-400"
											: "text-slate-800 dark:text-white"
								}`}
							>
								{formatValue(setting.value)}
							</span>
						</div>
					))}
					{settings.length === 0 && (
						<p className="text-sm text-slate-400 italic">
							No settings to display.
						</p>
					)}
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || settings.length === 0}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || settings.length === 0
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-purple-600 text-white hover:shadow-lg active:scale-[0.98]"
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
							<span className="material-icons-round text-lg">
								arrow_forward_ios
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [settings, setSettings] = React.useState(data || {});

	// Update local state if data prop changes (e.g. from parent re-render)
	React.useEffect(() => {
		if (data) {
			setSettings(data);
		}
	}, [data]);

	const handleSettingChange = (key, value) => {
		setSettings((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const formatKey = (key) => {
		// Convert snake_case or camelCase to Title Case
		return key
			.replace(/([A-Z])/g, " $1")
			.replace(/_/g, " ")
			.replace(/\b\w/g, (char) => char.toUpperCase())
			.trim();
	};

	const renderValueInput = (key, value) => {
		const isBoolean = typeof value === "boolean" || value === "true" || value === "false";

		if (isBoolean) {
			const boolValue = value === true || value === "true";
			return (
				<div
					onClick={() => !isExecuted && handleSettingChange(key, !boolValue)}
					className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
						boolValue
							? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
							: "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
					}`}
				>
					{boolValue ? "Enabled" : "Disabled"}
				</div>
			);
		}

		return (
			<EditableField
				value={value}
				onChange={(val) => handleSettingChange(key, val)}
				className="text-sm font-medium text-slate-800 dark:text-white text-right"
				disabled={isExecuted}
			/>
		);
	};

	const hasSettings = Object.keys(settings).length > 0;

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool === "GetWorkflowSettingsTool" ? "View Settings" : "Update Settings"}
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						Updated
					</span>
				)}
			</div>

			<div className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				{hasSettings ? (
					<div className="space-y-3">
						<p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
							{isExecuted
								? "The following settings were updated:"
								: "Review and modify settings before applying:"}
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
									<span className="text-sm text-slate-600 dark:text-slate-300 font-medium">
										{formatKey(key)}
									</span>
									{renderValueInput(key, value)}
								</div>
							))}
						</div>
					</div>
				) : (
					<div className="text-center py-6 text-slate-500">
						<span className="material-icons-round text-3xl mb-2 opacity-50">tune</span>
						<p className="text-sm">
							{tool === "GetWorkflowSettingsTool"
								? "Ready to fetch current workflow settings."
								: "No settings specified to update."}
						</p>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, settings)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>Executed</span>
					) : (
						<>
							<span>
								{tool === "GetWorkflowSettingsTool" ? "Fetch Settings" : "Update Settings"}
							</span>
							<span className="material-icons-round text-lg">arrow_forward</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

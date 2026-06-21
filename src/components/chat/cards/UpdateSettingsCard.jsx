import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	// Flatten data to avoid nested objects if possible, or just use data as is
	// Assuming data is an object with settings keys and values
	const [editableData, setEditableData] = React.useState({ ...data });

	const handleFieldChange = (key, value) => {
		setEditableData((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const isReadOnly = tool === "GetWorkflowSettingsTool";

	// specific title logic
	const getTitle = () => {
		if (tool === "UpdateSettingsTool") return "General Settings";
		if (tool === "UpdateWorkflowSettingsTool") return "Workflow Settings";
		if (tool === "GetWorkflowSettingsTool") return "Workflow Configuration";
		return "Settings";
	};

	const formatKey = (key) => {
		// Convert snake_case or camelCase to Title Case
		return key
			.replace(/([A-Z])/g, " $1")
			.replace(/_/g, " ")
			.toLowerCase()
			.replace(/\b\w/g, (c) => c.toUpperCase())
			.trim();
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{isExecuted ? "Settings Applied" : getTitle()}
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-3 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{Object.keys(editableData).length === 0 ? (
					<p className="text-sm text-slate-500 italic">
						No settings available to display.
					</p>
				) : (
					Object.entries(editableData).map(([key, value]) => (
						<div
							key={key}
							className="flex flex-col gap-1 border-b border-slate-100 dark:border-slate-700/50 pb-2 last:border-0"
						>
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								{formatKey(key)}
							</p>
							{isReadOnly ? (
								<div className="text-sm font-medium text-slate-800 dark:text-white">
									{typeof value === "boolean"
										? value
											? "Enabled"
											: "Disabled"
										: typeof value === "object" && value !== null
											? JSON.stringify(value)
											: String(value)}
								</div>
							) : typeof value === "object" && value !== null ? (
								<div className="text-xs text-slate-500 italic py-1">
									Complex setting (cannot edit inline)
								</div>
							) : typeof value === "boolean" ? (
								<div
									role="button"
									tabIndex={0}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ") {
											handleFieldChange(key, !value);
										}
									}}
									onClick={() => handleFieldChange(key, !value)}
									className={`cursor-pointer inline-flex items-center px-2 py-1 rounded text-xs font-bold ${value ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}
								>
									{value ? "ENABLED" : "DISABLED"}
								</div>
							) : (
								<EditableField
									value={value}
									onChange={(val) => handleFieldChange(key, val)}
									className="text-sm font-medium text-slate-800 dark:text-white"
								/>
							)}
						</div>
					))
				)}
			</div>
			{!isReadOnly && (
				<div className="p-3 pt-0">
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, editableData)}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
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
								<span>Save Settings</span>
								<span className="material-icons-round text-lg">save</span>
							</>
						)}
					</button>
				</div>
			)}
		</div>
	);
};

export default UpdateSettingsCard;

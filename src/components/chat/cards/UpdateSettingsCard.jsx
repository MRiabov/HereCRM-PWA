import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({
	tool = "UpdateSettingsTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [editableData, setEditableData] = React.useState(data || {});

	const formatKey = (key) => {
		// Convert snake_case or camelCase to Title Case with spaces
		return key
			.replace(/([A-Z])/g, " $1")
			.replace(/_/g, " ")
			.replace(/\b\w/g, (l) => l.toUpperCase())
			.trim();
	};

	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? "Enabled" : "Disabled";
		}
		if (value === null || value === undefined) {
			return "";
		}
		return value.toString();
	};

	const handleFieldChange = (key, value) => {
		setEditableData((prev) => {
			let finalValue = value;
			// Preserve boolean types if original was boolean
			if (typeof prev[key] === "boolean") {
				if (value.toLowerCase() === "true" || value.toLowerCase() === "enabled")
					finalValue = true;
				else if (
					value.toLowerCase() === "false" ||
					value.toLowerCase() === "disabled"
				)
					finalValue = false;
			}
			// Preserve number types if original was number
			if (typeof prev[key] === "number") {
				finalValue = parseFloat(value);
				if (isNaN(finalValue)) finalValue = prev[key]; // Revert if invalid
			}

			return {
				...prev,
				[key]: finalValue,
			};
		});
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{(tool.replace("Tool", "").replace("Update", "").replace("Settings", "").trim() || "General")} Settings
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<div className="space-y-3">
					{Object.entries(editableData).map(([key, value]) => {
						// Skip complex objects for now, focus on primitive settings
						if (typeof value === "object" && value !== null) return null;

						return (
							<div
								key={key}
								className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
							>
								<div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
									{formatKey(key)}
								</div>
								<EditableField
									value={value}
									onChange={(val) => handleFieldChange(key, val)}
									formatDisplay={formatValue}
									className="text-sm font-medium text-slate-800 dark:text-white"
								/>
							</div>
						);
					})}
				</div>
			</div>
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

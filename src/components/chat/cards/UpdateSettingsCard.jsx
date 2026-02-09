import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({
	tool = "UpdateSettingsTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [editableData, setEditableData] = React.useState(data || {});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const formatKey = (key) => {
		return key
			.split("_")
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(" ");
	};

	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? "Enabled" : "Disabled";
		}
		if (typeof value === "string") {
			if (value.includes("_")) {
				return value
					.split("_")
					.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
					.join(" ");
			}
			return value;
		}
		return value;
	};

	const renderValueInput = (key, value) => {
		if (typeof value === "boolean") {
			return (
				<button
					disabled={isExecuted}
					onClick={() => handleFieldChange(key, !value)}
					className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
						value
							? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
							: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
					} ${isExecuted ? "cursor-default opacity-70" : "hover:scale-105 active:scale-95"}`}
				>
					{value ? "Enabled" : "Disabled"}
				</button>
			);
		}

		if (isExecuted) {
			return (
				<span className="text-sm font-medium text-slate-800 dark:text-white text-right">
					{formatValue(value)}
				</span>
			);
		}

		return (
			<EditableField
				value={value}
				onChange={(val) => handleFieldChange(key, val)}
				className="text-sm font-medium text-slate-800 dark:text-white text-right"
				placeholder="Click to edit"
			/>
		);
	};

	const settingKeys = Object.keys(editableData);

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						tune
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool === "UpdateWorkflowSettingsTool"
							? "Workflow Settings"
							: "Settings Update"}
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
						<span className="material-icons-round text-xs">check</span>
						UPDATED
					</span>
				)}
			</div>

			<div
				className={`p-4 space-y-3 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{settingKeys.length === 0 ? (
					<p className="text-sm text-slate-500 italic">
						No settings to update provided.
					</p>
				) : (
					settingKeys.map((key) => (
						<div
							key={key}
							className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
						>
							<span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
								{formatKey(key)}
							</span>
							<div className="flex-1 ml-4 flex justify-end">
								{renderValueInput(key, editableData[key])}
							</div>
						</div>
					))
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || settingKeys.length === 0}
					onClick={() => onExecute(tool, editableData)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-primary-dark text-white hover:shadow-lg active:scale-[0.98]"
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

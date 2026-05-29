import React, { useState, useEffect } from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [editableData, setEditableData] = useState({});

	useEffect(() => {
		if (data) {
			setEditableData({ ...data });
		}
	}, [data]);

	const handleFieldChange = (key, value) => {
		setEditableData((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const formatKey = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/\b\w/g, (l) => l.toUpperCase())
			.replace("Workflow", "")
			.trim();
	};

	const renderField = (key, value) => {
		if (typeof value === "boolean") {
			return (
				<div
					key={key}
					className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700"
				>
					<span className="text-sm font-medium text-slate-600 dark:text-slate-300">
						{formatKey(key)}
					</span>
					<button
						onClick={() => !isExecuted && handleFieldChange(key, !value)}
						className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
							value
								? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
								: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400"
						}`}
						disabled={isExecuted}
					>
						{value ? "Enabled" : "Disabled"}
					</button>
				</div>
			);
		}

		return (
			<div key={key} className="flex flex-col gap-1">
				<span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
					{formatKey(key)}
				</span>
				<EditableField
					value={value}
					onChange={(val) => {
						// Try to preserve type
						let parsedVal = val;
						if (typeof data[key] === "number") {
							parsedVal = parseFloat(val);
							if (isNaN(parsedVal)) parsedVal = val;
						}
						handleFieldChange(key, parsedVal);
					}}
					readOnly={isExecuted}
					className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
				/>
			</div>
		);
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool === "UpdateSettingsTool"
							? "General Settings"
							: tool.includes("Workflow")
								? "Workflow Settings"
								: `${tool.replace("Tool", "").replace("Update", "").replace("Get", "")} Settings`}
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Updated <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				{Object.keys(editableData).length > 0 ? (
					<div className="space-y-3">
						{Object.entries(editableData).map(([key, value]) =>
							renderField(key, value),
						)}
					</div>
				) : (
					<p className="text-sm text-slate-500 italic">
						No settings to display.
					</p>
				)}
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
							<span>Changes Applied</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Apply Changes</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

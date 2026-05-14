import React, { useState, useEffect } from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted }) => {
	const [settings, setSettings] = useState({});

	useEffect(() => {
		if (data) {
			setSettings(data);
		}
	}, [data]);

	const handleChange = (key, value) => {
		// Attempt to preserve type if possible (e.g. number)
		let parsedValue = value;
		if (typeof data[key] === "number" && !isNaN(Number(value))) {
			parsedValue = Number(value);
		} else if (typeof data[key] === "boolean") {
			// Basic boolean handling from text input
			if (String(value).toLowerCase() === "true") parsedValue = true;
			if (String(value).toLowerCase() === "false") parsedValue = false;
		}

		setSettings((prev) => ({
			...prev,
			[key]: parsedValue,
		}));
	};

	const handleSave = () => {
		onExecute(tool, settings);
	};

	const formatKey = (key) => {
		return key
			.split("_")
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(" ");
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool
							.replace("Tool", "")
							.replace(/([A-Z])/g, " $1")
							.trim()}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				{Object.keys(settings).length === 0 ? (
					<p className="text-sm text-slate-500 italic">No settings available.</p>
				) : (
					<div className="space-y-3">
						{Object.entries(settings).map(([key, value]) => (
							<div key={key} className="flex flex-col gap-1">
								<label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
									{formatKey(key)}
								</label>
								<EditableField
									value={value}
									onChange={(newValue) => handleChange(key, newValue)}
									className="text-sm p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50"
									placeholder={`Enter ${formatKey(key)}`}
									formatDisplay={(val) => {
										if (typeof val === "boolean") {
											return val ? "Enabled" : "Disabled";
										}
										return val;
									}}
								/>
							</div>
						))}
					</div>
				)}
			</div>
			{!isExecuted && (
				<div className="p-3 pt-0">
					<button
						onClick={handleSave}
						className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Save Changes</span>
						<span className="material-icons-round text-lg">save</span>
					</button>
				</div>
			)}
		</div>
	);
};

export default UpdateSettingsCard;

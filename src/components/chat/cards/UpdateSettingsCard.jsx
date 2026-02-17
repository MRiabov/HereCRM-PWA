import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const initialSettings = data?.settings || data || {};
	const [settings, setSettings] = React.useState(initialSettings);

	const handleChange = (key, value) => {
		setSettings((prev) => {
			const originalValue = prev[key];
			let newValue = value;

			// Attempt to preserve type if it was a number
			if (typeof originalValue === "number") {
				const parsed = parseFloat(value);
				if (!isNaN(parsed)) {
					newValue = parsed;
				}
			}

			return {
				...prev,
				[key]: newValue,
			};
		});
	};

	const formatKey = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/\b\w/g, (l) => l.toUpperCase());
	};

	const handleSave = () => {
		onExecute(tool, { settings });
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-500 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-purple-500 tracking-wide uppercase">
						{tool.replace("Tool", "").replace(/([A-Z])/g, " $1").trim()}
					</span>
				</div>
			</div>
			<div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				{Object.entries(settings).map(([key, value]) => (
					<div key={key} className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0 last:pb-0">
						<span className="text-sm font-medium text-slate-600 dark:text-slate-400">
							{formatKey(key)}
						</span>
						<div className="flex-1 ml-4 text-right">
							{typeof value === "boolean" ? (
								<button
									onClick={() => handleChange(key, !value)}
									className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
										value
											? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
											: "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
									}`}
								>
									{value ? "Enabled" : "Disabled"}
								</button>
							) : (
								<EditableField
									value={value}
									onChange={(val) => handleChange(key, val)}
									className="text-sm font-semibold text-slate-800 dark:text-white"
								/>
							)}
						</div>
					</div>
				))}
                {Object.keys(settings).length === 0 && (
                    <div className="text-center text-slate-400 text-sm italic py-4">
                        No settings to display.
                    </div>
                )}
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={handleSave}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-purple-500 hover:bg-purple-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Updates Saved</span>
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
		</div>
	);
};

export default UpdateSettingsCard;

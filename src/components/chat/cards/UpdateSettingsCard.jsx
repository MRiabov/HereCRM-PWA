import React from "react";
import EditableField from "../EditableField";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [settings, setSettings] = React.useState(data || {});

	const handleFieldChange = (key, value) => {
		setSettings((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const formatKey = (key) => {
		return key
			.replace(/([A-Z])/g, " $1")
			.replace(/^./, (str) => str.toUpperCase());
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool === "UpdateWorkflowSettingsTool"
							? "Workflow Settings"
							: "Update Settings"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{Object.entries(settings).map(([key, value]) => (
					<div key={key} className="flex items-start gap-3">
						<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
							<span className="material-icons-round text-lg">tune</span>
						</div>
						<div className="flex-1">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								{formatKey(key)}
							</p>
							{typeof value === "boolean" ? (
								<div
									onClick={() =>
										!isExecuted && handleFieldChange(key, !value)
									}
									className="cursor-pointer flex items-center gap-2 mt-1"
								>
									<div
										className={`w-10 h-5 rounded-full relative transition-colors ${value ? "bg-primary" : "bg-slate-300 dark:bg-slate-600"}`}
									>
										<div
											className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${value ? "translate-x-5" : ""}`}
										/>
									</div>
									<span className="text-sm font-medium text-slate-700 dark:text-slate-200">
										{value ? "Enabled" : "Disabled"}
									</span>
								</div>
							) : typeof value === "object" ? (
								<pre className="text-xs bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-slate-100 dark:border-slate-700 overflow-auto">
									{JSON.stringify(value, null, 2)}
								</pre>
							) : (
								<EditableField
									value={value}
									onChange={(val) => handleFieldChange(key, val)}
									className="text-sm font-medium text-slate-800 dark:text-white"
								/>
							)}
						</div>
					</div>
				))}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, settings)}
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
							<span>Update Settings</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

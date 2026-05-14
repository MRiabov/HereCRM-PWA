import { useState } from "react";
import EditableField from "../EditableField";

const formatKey = (key) => {
	if (!key) return "";
	return key
		.replace(/_/g, " ")
		.replace(/([A-Z])/g, " $1")
		.trim()
		.replace(/\b\w/g, (c) => c.toUpperCase());
};

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [settings, setSettings] = useState(data || {});

	const handleChange = (key, value) => {
		setSettings((prev) => ({ ...prev, [key]: value }));
	};

	const entries = Object.entries(settings);

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{tool
							.replace("Tool", "")
							.replace(/([A-Z])/g, " $1")
							.trim()}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{entries.length === 0 ? (
					<p className="text-sm text-slate-500 italic">
						No settings to update.
					</p>
				) : (
					<div className="space-y-3">
						{entries.map(([key, value]) => (
							<div key={key} className="flex flex-col gap-1">
								<span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
									{formatKey(key)}
								</span>
								{typeof value === "boolean" ? (
									// biome-ignore lint/a11y/useSemanticElements: Toggle button implemented as div for layout simplicity
									<div
										className="flex items-center gap-2 cursor-pointer w-fit"
										onClick={() => !isExecuted && handleChange(key, !value)}
										role="button"
										tabIndex={0}
										onKeyDown={(e) => {
											if (!isExecuted && (e.key === "Enter" || e.key === " ")) {
												e.preventDefault();
												handleChange(key, !value);
											}
										}}
									>
										<div
											className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 ${value ? "bg-primary" : "bg-slate-300 dark:bg-slate-600"}`}
										>
											<div
												className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${value ? "translate-x-4" : "translate-x-0"}`}
											/>
										</div>
										<span className="text-sm font-medium text-slate-700 dark:text-slate-300">
											{value ? "Enabled" : "Disabled"}
										</span>
									</div>
								) : (
									<EditableField
										value={value}
										onChange={(val) => handleChange(key, val)}
										className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-slate-100 dark:border-slate-700"
									/>
								)}
							</div>
						))}
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted || entries.length === 0}
					onClick={() => onExecute(tool, settings)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || entries.length === 0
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

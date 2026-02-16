import React, { useState } from "react";
import { useSettings } from "../../../context/SettingsContext";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const { updateSettings } = useSettings();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(isExecuted);

	const handleUpdate = async () => {
		setLoading(true);
		setError(null);
		try {
			await updateSettings(data);
			setSuccess(true);
			if (onExecute) onExecute(tool, data);
		} catch (err) {
			console.error("Failed to update settings:", err);
			setError(err.message || "Failed to update settings");
		} finally {
			setLoading(false);
		}
	};

	if (success) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark p-4">
				<div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold mb-2">
					<span className="material-icons-round">check_circle</span>
					<span>Settings Updated</span>
				</div>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					Your settings have been successfully updated.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Update Settings
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-gray-700 dark:text-gray-300">
					The following settings will be updated:
				</p>
				<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 max-h-40 overflow-y-auto">
					<ul className="space-y-1">
						{Object.entries(data).map(([key, value]) => (
							<li key={key} className="text-xs flex justify-between">
								<span className="font-semibold text-slate-600 dark:text-slate-400 capitalize">
									{key.replace(/_/g, " ")}:
								</span>
								<span className="text-slate-800 dark:text-slate-200">
									{typeof value === "boolean"
										? value
											? "Enabled"
											: "Disabled"
										: typeof value === "object"
											? JSON.stringify(value)
											: String(value)}
								</span>
							</li>
						))}
					</ul>
				</div>

				{error && (
					<div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/30">
						{error}
					</div>
				)}

				<button
					onClick={handleUpdate}
					disabled={loading}
					className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{loading ? (
						<div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
					) : (
						<>
							<span className="material-icons-round">save</span>
							<span>Confirm Update</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

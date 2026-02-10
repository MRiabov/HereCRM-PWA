import { useEffect, useState } from "react";
import { api } from "../../../services/api";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [settings, setSettings] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [localChanges, setLocalChanges] = useState({});

	useEffect(() => {
		const loadSettings = async () => {
			try {
				const current = await api.getBusinessSettings();
				setSettings(current);
				// If tool provided data (e.g., from AI), merge it into local changes
				if (data && typeof data === "object") {
					setLocalChanges(data);
				}
			} catch (err) {
				setError("Failed to load settings");
				console.error(err);
			} finally {
				setLoading(false);
			}
		};
		loadSettings();
	}, [data]);

	const handleToggle = (key) => {
		setLocalChanges((prev) => {
			const currentVal =
				prev[key] !== undefined ? prev[key] : settings?.[key] || false;
			return { ...prev, [key]: !currentVal };
		});
	};

	const handleChange = (key, value) => {
		setLocalChanges((prev) => ({ ...prev, [key]: value }));
	};

	const handleSave = async () => {
		try {
			// Call API directly for updates
			await api.updateBusinessSettings(localChanges);
			// Call onExecute to signal completion to chat
			onExecute(tool, localChanges);
		} catch (_err) {
			setError("Failed to save settings");
		}
	};

	const formatLabel = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/([A-Z])/g, " $1")
			.replace(/^./, (str) => str.toUpperCase());
	};

	if (loading) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card p-4 animate-pulse">
				<div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
				<div className="space-y-3">
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm">
				{error}
			</div>
		);
	}

	// Merge settings with local changes for display
	const displaySettings = { ...settings, ...localChanges };

	// Filter out non-editable fields if necessary, or just show everything
	const settingKeys = Object.keys(displaySettings).filter(
		(k) => k !== "id" && k !== "business_id",
	);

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
							: "Business Settings"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{settingKeys.length === 0 && (
					<p className="text-sm text-slate-500 text-center py-4">
						No settings available.
					</p>
				)}

				{settingKeys.map((key) => {
					const value = displaySettings[key];
					const isBool = typeof value === "boolean";

					return (
						<div
							key={key}
							className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800 last:border-0"
						>
							<span className="text-sm font-medium text-slate-700 dark:text-slate-300">
								{formatLabel(key)}
							</span>
							{isBool ? (
								<button
									type="button"
									onClick={() => handleToggle(key)}
									className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
										value ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"
									}`}
								>
									<span
										className={`${
											value ? "translate-x-6" : "translate-x-1"
										} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
									/>
								</button>
							) : (
								<input
									type="text"
									value={value || ""}
									onChange={(e) => handleChange(key, e.target.value)}
									className="text-sm text-right bg-transparent border-none focus:ring-0 text-slate-600 dark:text-slate-400 placeholder-slate-300 w-1/2"
								/>
							)}
						</div>
					);
				})}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted || Object.keys(localChanges).length === 0}
					onClick={handleSave}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || Object.keys(localChanges).length === 0
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-green-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Settings Saved</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Save Changes</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateSettingsCard;

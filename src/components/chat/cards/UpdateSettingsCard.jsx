const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isGet = tool === "GetWorkflowSettingsTool";

	// Flatten data to simple key-value for display if possible, or use as is
	// For Update, data is likely { key: value } or { setting_group: { ... } }
	// For Get, data is likely the full settings object

	const formatKey = (key) => {
		return key
			.replace(/_/g, " ")
			.replace(/([A-Z])/g, " $1")
			.replace(/^./, (str) => str.toUpperCase());
	};

	const formatValue = (val) => {
		if (typeof val === "boolean") return val ? "Enabled" : "Disabled";
		if (val === null || val === undefined) return "Not Set";
		if (typeof val === "object") return JSON.stringify(val);
		return String(val);
	};

	const renderSettingsList = (obj, prefix = "") => {
		return Object.entries(obj).map(([key, value]) => {
			if (key === "id" || key.includes("_id")) return null; // Skip IDs

			if (
				typeof value === "object" &&
				value !== null &&
				!Array.isArray(value)
			) {
				return (
					<div key={key} className="mt-2">
						<h4 className="text-xs font-bold text-slate-500 uppercase mb-1 border-b border-slate-100 dark:border-slate-700 pb-1">
							{formatKey(key)}
						</h4>
						<div className="pl-2 border-l-2 border-slate-100 dark:border-slate-700">
							{renderSettingsList(value, `${prefix}${key}.`)}
						</div>
					</div>
				);
			}

			return (
				<div
					key={key}
					className="flex justify-between items-center py-1 text-sm"
				>
					<span className="text-slate-600 dark:text-slate-400 font-medium">
						{formatKey(key)}
					</span>
					<span
						className={`font-semibold ${typeof value === "boolean" ? (value ? "text-emerald-600" : "text-slate-400") : "text-slate-800 dark:text-white"}`}
					>
						{formatValue(value)}
					</span>
				</div>
			);
		});
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isGet ? "Workflow Settings" : "Update Settings"}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
				{isGet ? (
					<div className="space-y-1">{renderSettingsList(data)}</div>
				) : (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<p className="text-xs text-slate-500 mb-2">
							Review changes to be applied:
						</p>
						{renderSettingsList(data)}
					</div>
				)}
			</div>

			{!isGet && (
				<div className="p-3 pt-0">
					<button
						type="button"
						disabled={isExecuted}
						onClick={() => onExecute(tool, data)}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>Updated</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>Confirm Update</span>
								<span className="material-icons-round text-lg">save_as</span>
							</>
						)}
					</button>
				</div>
			)}
		</div>
	);
};

export default UpdateSettingsCard;

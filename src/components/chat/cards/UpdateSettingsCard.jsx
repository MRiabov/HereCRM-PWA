import React from "react";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const formatKey = (key) => {
		if (!key) return "";
		return key
			.split("_")
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(" ");
	};

	const formatValue = (value) => {
		if (typeof value === "boolean") {
			return value ? (
				<span className="text-green-600 dark:text-green-400 font-semibold">
					Enabled
				</span>
			) : (
				<span className="text-red-500 dark:text-red-400 font-semibold">
					Disabled
				</span>
			);
		}
		if (value === null || value === undefined) {
			return <span className="text-gray-400 italic">Not set</span>;
		}
		return <span className="text-slate-800 dark:text-white">{String(value)}</span>;
	};

	const entries = Object.entries(data || {});

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-500 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "settings"}
					</span>
					<span className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-wide uppercase">
						{isExecuted ? "Settings Updated" : "Update Settings"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<p className="text-xs text-slate-500 dark:text-slate-400">
					The following settings will be updated:
				</p>
				<div className="space-y-3">
					{entries.length === 0 ? (
						<div className="text-sm text-slate-500 italic">
							No settings specified.
						</div>
					) : (
						entries.map(([key, value]) => (
							<div
								key={key}
								className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
							>
								<span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
									{formatKey(key)}
								</span>
								<div className="text-sm">{formatValue(value)}</div>
							</div>
						))
					)}
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || entries.length === 0}
					onClick={() => onExecute(tool, data)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || entries.length === 0
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-purple-600 hover:bg-purple-700 text-white hover:shadow-lg active:scale-[0.98]"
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

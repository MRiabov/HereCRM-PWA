import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const handleExecute = async () => {
		setIsLoading(true);
		setError(null);

		try {
			if (tool === "ConnectQuickBooksTool") {
				const response = await api.getQBConnectUrl();
				if (response && response.url) {
					window.location.href = response.url;
				} else {
					throw new Error("Invalid response from server");
				}
			} else {
				// Let the parent component handle other tools
				onExecute(tool, data);
			}
		} catch (err) {
			console.error("QuickBooks connection error:", err);
			setError(err.message || "Failed to process QuickBooks request");
		} finally {
			setIsLoading(false);
		}
	};

	const getToolInfo = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return {
					title: "Connect QuickBooks",
					color: "bg-green-50 text-green-700 border-green-200",
					description: "Connect your QuickBooks Online account to sync invoices and customers."
				};
			case "DisconnectQuickBooksTool":
				return {
					title: "Disconnect QuickBooks",
					color: "bg-red-50 text-red-700 border-red-200",
					description: "Disconnect your QuickBooks Online account. This will stop syncing invoices and customers."
				};
			case "GetSyncStatusTool":
				return {
					title: "Sync Status",
					color: "bg-blue-50 text-blue-700 border-blue-200",
					description: "Check the current synchronization status with QuickBooks Online."
				};
			default:
				return {
					title: "QuickBooks Integration",
					color: "bg-gray-50 text-gray-700 border-gray-200",
					description: "Manage QuickBooks integration settings."
				};
		}
	};

	const { title, color, description } = getToolInfo();

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`px-4 py-3 border-b flex items-center gap-3 ${color}`}>
				<div className="p-1.5 bg-white/60 dark:bg-black/20 rounded-lg shadow-sm">
					{/* Simple icon representation */}
					<div className="w-5 h-5 font-bold flex items-center justify-center rounded bg-green-600 text-white text-xs">
						qb
					</div>
				</div>
				<h3 className="font-bold text-sm tracking-tight">{title}</h3>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					{description}
				</p>

				{error && (
					<div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg">
						{error}
					</div>
				)}

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<div className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Parameters</div>
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300 font-mono">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={handleExecute}
					disabled={isExecuted || isLoading}
					className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
						isExecuted || isLoading
							? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed"
							: "bg-primary hover:bg-blue-600 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isLoading ? (
						<span className="material-icons-round text-sm animate-spin">refresh</span>
					) : isExecuted ? (
						<>
							<span className="material-icons-round text-sm">check_circle</span>
							<span>Executed</span>
						</>
					) : (
						<>
							<span>Confirm & Execute</span>
							<span className="material-icons-round text-sm">arrow_forward</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

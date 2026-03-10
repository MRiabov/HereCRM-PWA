import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const getDisplayName = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return "Connect QuickBooks";
			case "DisconnectQuickBooksTool":
				return "Disconnect QuickBooks";
			case "GetSyncStatusTool":
				return "QuickBooks Sync Status";
			default:
				return tool.replace("Tool", "");
		}
	};

	const handleExecute = async () => {
		setIsLoading(true);
		setError(null);

		try {
			if (tool === "ConnectQuickBooksTool") {
				const response = await api.getQBConnectUrl();
				if (response && response.url) {
					window.location.href = response.url;
				} else {
					throw new Error("Invalid response from server.");
				}
			} else {
				// Let the standard chat tool execution flow handle this
				await onExecute(tool, data);
			}
		} catch (err) {
			console.error(`Error executing ${tool}:`, err);
			setError(err.message || "Failed to execute QuickBooks action.");
		} finally {
			setIsLoading(false);
		}
	};

	const getIconName = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return "link";
			case "DisconnectQuickBooksTool":
				return "link_off";
			case "GetSyncStatusTool":
				return "sync";
			default:
				return "receipt_long";
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-emerald-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-symbols-outlined text-emerald-600 dark:text-emerald-500 text-sm bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-md">
						{getIconName()}
					</span>
					<span className="text-xs font-bold text-emerald-700 dark:text-emerald-500 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-700 dark:text-slate-300">
					{tool === "ConnectQuickBooksTool" && "Connect your QuickBooks account to synchronize invoices and customers."}
					{tool === "DisconnectQuickBooksTool" && "Disconnect your QuickBooks account and stop synchronizing data."}
					{tool === "GetSyncStatusTool" && "Check the current status of the QuickBooks integration."}
				</p>

				{error && (
					<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg border border-red-200 dark:border-red-800 text-sm">
						{error}
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={handleExecute}
					disabled={isExecuted || isLoading}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 ${
						isExecuted || isLoading
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
							: tool === "DisconnectQuickBooksTool"
								? "bg-red-600 hover:bg-red-700 text-white shadow-red-600/20 hover:shadow-red-600/40"
								: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:shadow-emerald-600/40 active:scale-[0.98]"
					}`}
				>
					{isLoading && (
						<span className="material-symbols-outlined animate-spin text-lg">
							progress_activity
						</span>
					)}
					<span>
						{isExecuted
							? "Executed"
							: isLoading
								? "Processing..."
								: getDisplayName()}
					</span>
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

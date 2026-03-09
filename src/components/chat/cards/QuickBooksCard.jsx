import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const getTitle = () => {
		if (tool === "ConnectQuickBooksTool") return "Connect QuickBooks";
		if (tool === "DisconnectQuickBooksTool") return "Disconnect QuickBooks";
		if (tool === "GetSyncStatusTool") return "QuickBooks Sync Status";
		return "QuickBooks Action";
	};

	const getIcon = () => {
		if (tool === "ConnectQuickBooksTool") return "link";
		if (tool === "DisconnectQuickBooksTool") return "link_off";
		if (tool === "GetSyncStatusTool") return "sync";
		return "account_balance";
	};

	const getDescription = () => {
		if (tool === "ConnectQuickBooksTool") {
			return "Connect your QuickBooks Online account to automatically sync customers, invoices, and payments.";
		}
		if (tool === "DisconnectQuickBooksTool") {
			return "Disconnect your QuickBooks Online account. This will stop automatic synchronization.";
		}
		if (tool === "GetSyncStatusTool") {
			return "Check the current synchronization status with your QuickBooks Online account.";
		}
		return "Execute QuickBooks action.";
	};

	const handleExecute = async () => {
		if (tool === "ConnectQuickBooksTool") {
			try {
				setIsLoading(true);
				setError(null);
				// Triggers connection by redirecting to QBO OAuth
				const url = await api.getQBConnectUrl();
				window.location.href = url;
				// After redirect we won't execute onExecute, but just in case
				onExecute(tool, data);
			} catch (err) {
				console.error("Failed to get QuickBooks connect URL", err);
				setError("Failed to initialize QuickBooks connection. Please try again.");
				setIsLoading(false);
			}
		} else {
			// For disconnect and sync status, just execute normally through the chat
			onExecute(tool, data);
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-green-100 dark:border-green-900/30 flex justify-between items-center">
				<div className="flex items-center gap-2">
					<div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 dark:text-green-400">
						<span className="material-icons-round text-lg">{getIcon()}</span>
					</div>
					<div>
						<h3 className="font-bold text-slate-800 dark:text-white text-sm tracking-tight">
							{getTitle()}
						</h3>
						<p className="text-[10px] text-green-600 dark:text-green-400 font-semibold uppercase tracking-wider">
							Integration
						</p>
					</div>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					{getDescription()}
				</p>

				{error && (
					<div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg border border-red-100 dark:border-red-800/30">
						{error}
					</div>
				)}

				{data && Object.keys(data).length > 0 && tool !== "ConnectQuickBooksTool" && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<div className="space-y-2">
							{Object.entries(data).map(([key, value]) => (
								<div key={key} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
									<span className="text-xs font-medium text-slate-500 dark:text-slate-400 min-w-[120px]">
										{key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}:
									</span>
									<span className="text-sm text-slate-800 dark:text-slate-200 font-medium break-all">
										{typeof value === 'object' ? JSON.stringify(value) : String(value)}
									</span>
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted || isLoading}
					onClick={handleExecute}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: tool === "DisconnectQuickBooksTool"
							? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
							: "bg-[#2ca01c] hover:bg-[#258717] text-white hover:shadow-lg active:scale-[0.98]" // Intuit Green
					}`}
				>
					{isLoading ? (
						<>
							<span className="animate-spin material-icons-round text-lg">sync</span>
							<span>Processing...</span>
						</>
					) : isExecuted ? (
						<>
							<span>Action Completed</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Confirm {getTitle()}</span>
							<span className="material-icons-round text-lg">{tool === "DisconnectQuickBooksTool" ? "link_off" : "arrow_forward"}</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

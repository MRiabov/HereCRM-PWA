import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [status, setStatus] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const handleConnect = async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await api.getQBConnectUrl();
			if (response.url) {
				window.location.href = response.url;
			} else {
				throw new Error("No URL returned from backend");
			}
		} catch (err) {
			console.error("Failed to get QB connect URL:", err);
			setError("Failed to initiate connection. Please try again.");
			setLoading(false);
		}
	};

	const handleDisconnect = async () => {
		setLoading(true);
		setError(null);
		try {
			// Execute the tool first to log it
			onExecute(tool, { action: "disconnect" });
		} catch (err) {
			console.error("Failed to disconnect QB:", err);
			setError("Failed to disconnect. Please try again.");
			setLoading(false);
		}
	};

	const handleCheckStatus = async () => {
		setLoading(true);
		setError(null);
		try {
			const settings = await api.getBusinessSettings();
			setStatus({
				connected: settings.quickbooks_connected,
				lastSync: settings.quickbooks_last_sync,
			});
			// Optionally log this tool execution if it wasn't automatic
			if (!isExecuted) {
				onExecute(tool, { action: "check_status" });
			}
		} catch (err) {
			console.error("Failed to get settings:", err);
			setError("Failed to check status.");
		} finally {
			setLoading(false);
		}
	};

	const handleSync = async () => {
		setLoading(true);
		setError(null);
		try {
			await api.triggerQBSync();
			// Re-fetch status to show update
			const settings = await api.getBusinessSettings();
			setStatus({
				connected: settings.quickbooks_connected,
				lastSync: settings.quickbooks_last_sync,
			});
		} catch (err) {
			console.error("Failed to sync:", err);
			setError("Sync failed. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	// Determine UI based on tool type
	const renderContent = () => {
		if (tool === "ConnectQuickBooksTool") {
			return (
				<div className="space-y-3">
					<p className="text-sm text-slate-600 dark:text-slate-300">
						Connect your QuickBooks Online account to sync invoices, customers,
						and payments.
					</p>
					{error && <p className="text-xs text-red-500">{error}</p>}
					<button
						onClick={handleConnect}
						disabled={loading || isExecuted}
						className="w-full bg-[#2CA01C] hover:bg-[#238a16] text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
					>
						{loading ? (
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
						) : (
							<span className="material-icons-round text-lg">link</span>
						)}
						Connect QuickBooks
					</button>
				</div>
			);
		}

		if (tool === "DisconnectQuickBooksTool") {
			return (
				<div className="space-y-3">
					<p className="text-sm text-slate-600 dark:text-slate-300">
						Are you sure you want to disconnect QuickBooks? This will stop all
						syncing.
					</p>
					{error && <p className="text-xs text-red-500">{error}</p>}
					<button
						onClick={handleDisconnect}
						disabled={loading || isExecuted}
						className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
					>
						{loading ? (
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
						) : (
							<span className="material-icons-round text-lg">link_off</span>
						)}
						Disconnect
					</button>
				</div>
			);
		}

		if (tool === "GetSyncStatusTool") {
			return (
				<div className="space-y-3">
					{!status && !isExecuted ? (
						<button
							onClick={handleCheckStatus}
							disabled={loading}
							className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
						>
							{loading ? (
								<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
							) : (
								<span className="material-icons-round text-lg">sync</span>
							)}
							Check Sync Status
						</button>
					) : (
						<div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700 space-y-2">
							<div className="flex justify-between items-center">
								<span className="text-sm text-slate-500">Status:</span>
								<span
									className={`text-sm font-semibold ${
										status?.connected || data?.connected
											? "text-green-500"
											: "text-slate-400"
									}`}
								>
									{status?.connected || data?.connected
										? "Connected"
										: "Not Connected"}
								</span>
							</div>
							<div className="flex justify-between items-center">
								<span className="text-sm text-slate-500">Last Sync:</span>
								<span className="text-sm text-slate-700 dark:text-slate-300">
									{status?.lastSync || data?.last_sync
										? new Date(
												status?.lastSync || data?.last_sync,
											).toLocaleString()
										: "Never"}
								</span>
							</div>
							{(status?.connected || data?.connected) && (
								<button
									onClick={handleSync}
									disabled={loading}
									className="w-full mt-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2 px-3 rounded hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-1"
								>
									<span className="material-icons-round text-sm">refresh</span>
									Sync Now
								</button>
							)}
						</div>
					)}
					{error && <p className="text-xs text-red-500">{error}</p>}
				</div>
			);
		}

		return null;
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-[#2CA01C] text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance_wallet
					</span>
					<span className="text-xs font-bold text-[#2CA01C] tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
			</div>
			<div className="p-4">{renderContent()}</div>
		</div>
	);
};

export default QuickBooksCard;

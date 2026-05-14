import React, { useEffect, useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({
	tool: _tool,
	data: _data,
	onExecute,
	isExecuted = false,
}) => {
	const [status, setStatus] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [syncing, setSyncing] = useState(false);

	useEffect(() => {
		const loadStatus = async () => {
			try {
				// Use getIntegrationsStatus to check QB connection
				const integrations = await api.getIntegrationsStatus();
				setStatus(integrations.quickbooks);
			} catch (_err) {
				setError("Failed to load QuickBooks status");
			} finally {
				setLoading(false);
			}
		};
		loadStatus();
	}, []);

	const handleConnect = async () => {
		try {
			const { url } = await api.getQBConnectUrl();
			// Open in new window or redirect
			window.location.href = url;
		} catch (_err) {
			setError("Failed to initiate connection");
		}
	};

	const handleDisconnect = async () => {
		try {
			await api.disconnectQB();
			setStatus({ is_connected: false });
			onExecute("DisconnectQuickBooksTool", { success: true });
		} catch (_err) {
			setError("Failed to disconnect");
		}
	};

	const handleSync = async () => {
		setSyncing(true);
		try {
			await api.triggerQBSync();
			// Optimistically update last sync time
			setStatus((prev) => ({ ...prev, last_sync: new Date().toISOString() }));
			onExecute("GetSyncStatusTool", { synced: true });
		} catch (_err) {
			setError("Sync failed");
		} finally {
			setSyncing(false);
		}
	};

	if (loading) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card p-4 animate-pulse">
				<div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
				<div className="h-20 bg-slate-100 dark:bg-slate-800 rounded"></div>
			</div>
		);
	}

	const isConnected = status?.is_connected;

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-600 tracking-wide uppercase">
						QuickBooks Online
					</span>
				</div>
				<div
					className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
						isConnected
							? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
							: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
					}`}
				>
					<span
						className={`w-1.5 h-1.5 rounded-full ${isConnected ? "bg-green-500" : "bg-slate-400"}`}
					></span>
					{isConnected ? "Connected" : "Not Connected"}
				</div>
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 rounded text-xs">
						{error}
					</div>
				)}

				<div className="flex flex-col items-center justify-center py-2 space-y-3">
					<img
						src="https://quickbooks.intuit.com/cas/dam/image/logo-quickbooks-stacked.svg"
						alt="QuickBooks"
						className="h-10 opacity-80"
					/>
					<p className="text-sm text-slate-500 text-center max-w-[80%]">
						{isConnected
							? "Your account is connected and syncing automatically."
							: "Connect your QuickBooks Online account to sync invoices, customers, and payments."}
					</p>

					{isConnected && status?.last_sync && (
						<p className="text-xs text-slate-400">
							Last synced: {new Date(status.last_sync).toLocaleString()}
						</p>
					)}
				</div>
			</div>

			<div className="p-3 pt-0 grid grid-cols-1 gap-2">
				{isConnected ? (
					<>
						<button
							type="button"
							disabled={syncing || isExecuted}
							onClick={handleSync}
							className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
						>
							<span
								className={`material-icons-round text-lg ${syncing ? "animate-spin" : ""}`}
							>
								sync
							</span>
							{syncing ? "Syncing..." : "Sync Now"}
						</button>
						<button
							type="button"
							disabled={isExecuted}
							onClick={handleDisconnect}
							className="w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium py-2 px-4 rounded-lg transition-all text-xs"
						>
							Disconnect Account
						</button>
					</>
				) : (
					<button
						type="button"
						disabled={isExecuted}
						onClick={handleConnect}
						className="w-full bg-[#2CA01C] hover:bg-[#238016] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Connect to QuickBooks</span>
						<span className="material-icons-round text-lg">link</span>
					</button>
				)}
			</div>
		</div>
	);
};

export default QuickBooksCard;

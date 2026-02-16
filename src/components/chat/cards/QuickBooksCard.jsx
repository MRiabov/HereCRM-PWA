import React, { useState, useEffect } from "react";
import { api } from "../../../services/api";
import { useSettings } from "../../../context/SettingsContext";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const { settings, fetchSettings } = useSettings();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(isExecuted);
	const [status, setStatus] = useState(null);

	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";
	const isSyncStatus = tool === "GetSyncStatusTool";

	useEffect(() => {
		if (settings) {
			setStatus({
				connected: settings.quickbooks_connected,
				lastSync: settings.quickbooks_last_sync,
			});
		}
	}, [settings]);

	const handleConnect = async () => {
		setLoading(true);
		setError(null);
		try {
			const { url } = await api.getQBConnectUrl();
			// In a real app, this redirects. For the card, we'll just redirect.
			window.location.href = url;
			if (onExecute) onExecute(tool, data);
		} catch (err) {
			console.error("Failed to get QB connect URL:", err);
			setError(err.message || "Failed to initiate connection");
			setLoading(false);
		}
	};

	const handleDisconnect = async () => {
		setLoading(true);
		setError(null);
		try {
			await api.disconnectQB();
			if (fetchSettings) await fetchSettings();
			setSuccess(true);
			if (onExecute) onExecute(tool, data);
		} catch (err) {
			console.error("Failed to disconnect QB:", err);
			setError(err.message || "Failed to disconnect");
		} finally {
			setLoading(false);
		}
	};

	const formatDate = (dateString) => {
		if (!dateString) return "Never";
		return new Date(dateString).toLocaleString([], {
			dateStyle: "medium",
			timeStyle: "short",
		});
	};

	if (success) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark p-4">
				<div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold mb-2">
					<span className="material-icons-round">check_circle</span>
					<span>Success</span>
				</div>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					{isDisconnect
						? "QuickBooks disconnected successfully."
						: "Action completed."}
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{isSyncStatus ? (
					<div className="space-y-3">
						<div className="flex items-center justify-between">
							<span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
								Status:
							</span>
							<span
								className={`text-sm font-bold ${
									status?.connected
										? "text-green-600 dark:text-green-400"
										: "text-gray-500 dark:text-gray-400"
								}`}
							>
								{status?.connected ? "Connected" : "Not Connected"}
							</span>
						</div>
						{status?.connected && (
							<div className="flex items-center justify-between">
								<span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
									Last Synced:
								</span>
								<span className="text-sm text-gray-600 dark:text-gray-400">
									{formatDate(status.lastSync)}
								</span>
							</div>
						)}
					</div>
				) : (
					<p className="text-sm text-gray-700 dark:text-gray-300">
						{isConnect
							? "Click below to connect your QuickBooks Online account."
							: "Are you sure you want to disconnect QuickBooks?"}
					</p>
				)}

				{error && (
					<div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/30">
						{error}
					</div>
				)}

				{!isSyncStatus && (
					<button
						onClick={isConnect ? handleConnect : handleDisconnect}
						disabled={loading}
						className={`w-full py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 font-semibold text-white ${
							isDisconnect
								? "bg-red-500 hover:bg-red-600"
								: "bg-primary hover:bg-blue-600"
						} disabled:opacity-50 disabled:cursor-not-allowed`}
					>
						{loading ? (
							<div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
						) : (
							<>
								<span className="material-icons-round">
									{isConnect ? "link" : "link_off"}
								</span>
								<span>
									{isConnect ? "Connect QuickBooks" : "Disconnect QuickBooks"}
								</span>
							</>
						)}
					</button>
				)}
			</div>
		</div>
	);
};

export default QuickBooksCard;

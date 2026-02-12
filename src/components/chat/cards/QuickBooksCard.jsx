import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [syncStatus, setSyncStatus] = useState(data?.last_sync || "Unknown");

	const handleConnect = async () => {
		setLoading(true);
		setError(null);
		try {
			const { url } = await api.getQBConnectUrl();
			// Notify chat that we are proceeding
			onExecute(tool, { status: "redirecting", url });
			// Redirect
			window.location.href = url;
		} catch (err) {
			console.error("Failed to get QB connect URL:", err);
			setError("Failed to initiate connection. Please try again.");
			setLoading(false);
		}
	};

	const handleDisconnect = async () => {
		if (
			!window.confirm(
				"Are you sure you want to disconnect QuickBooks? This will stop automatic synchronization.",
			)
		) {
			return;
		}
		setLoading(true);
		setError(null);
		try {
			await api.disconnectQB();
			onExecute(tool, { status: "disconnected" });
		} catch (err) {
			console.error("Failed to disconnect QB:", err);
			setError("Failed to disconnect. Please try again.");
			setLoading(false);
		}
	};

	const handleSync = async () => {
		setLoading(true);
		setError(null);
		try {
			await api.triggerQBSync();
			setSyncStatus("Syncing...");
			onExecute(tool, { status: "sync_triggered" });
		} catch (err) {
			console.error("Failed to trigger sync:", err);
			setError("Failed to trigger sync. Please try again.");
			setLoading(false);
		}
	};

	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";
	const isSync = tool === "GetSyncStatusTool";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-400 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="bg-red-50 dark:bg-red-900/10 p-2 rounded text-xs text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
						{error}
					</div>
				)}

				<div className="flex items-center gap-3">
					<div
						className={`w-12 h-12 rounded-xl flex items-center justify-center ${
							isConnect
								? "bg-gray-100 dark:bg-slate-700 text-gray-400"
								: "bg-green-50 dark:bg-green-900/20 text-green-600"
						}`}
					>
						<span className="material-icons-round text-2xl">
							{isConnect ? "link_off" : "sync"}
						</span>
					</div>
					<div>
						<h3 className="text-sm font-bold text-slate-800 dark:text-white">
							{isConnect
								? "Connect to QuickBooks"
								: isDisconnect
									? "Disconnect QuickBooks"
									: "QuickBooks Status"}
						</h3>
						<p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
							{isConnect
								? "Link your account for auto-sync."
								: isDisconnect
									? "Stop synchronizing data."
									: `Last Sync: ${syncStatus}`}
						</p>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				{isConnect && (
					<button
						disabled={loading || isExecuted}
						onClick={handleConnect}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							loading || isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-[#2CA01C] hover:bg-[#238a16] text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{loading ? (
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
						) : isExecuted ? (
							<>
								<span>Connecting...</span>
								<span className="material-icons-round text-lg">
									open_in_new
								</span>
							</>
						) : (
							<>
								<span>Connect QuickBooks</span>
								<span className="material-icons-round text-lg">login</span>
							</>
						)}
					</button>
				)}

				{isDisconnect && (
					<button
						disabled={loading || isExecuted}
						onClick={handleDisconnect}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							loading || isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{loading ? (
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
						) : isExecuted ? (
							<>
								<span>Disconnected</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>Disconnect</span>
								<span className="material-icons-round text-lg">logout</span>
							</>
						)}
					</button>
				)}

				{isSync && (
					<button
						disabled={loading || isExecuted}
						onClick={handleSync}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							loading || isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-blue-500 hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{loading ? (
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
						) : isExecuted ? (
							<>
								<span>Sync Triggered</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>Sync Now</span>
								<span className="material-icons-round text-lg">sync</span>
							</>
						)}
					</button>
				)}
			</div>
		</div>
	);
};

export default QuickBooksCard;

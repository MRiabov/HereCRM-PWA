import React from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const handleConnect = async () => {
		try {
			const response = await api.getQBConnectUrl();
			if (response && response.auth_url) {
				window.location.href = response.auth_url;
			} else {
				console.error("Failed to get QB connect URL");
			}
		} catch (error) {
			console.error("Error connecting to QuickBooks:", error);
		}
	};

	const isConnected = data?.is_connected || data?.connected || false;
	const lastSync = data?.last_sync || data?.last_sync_time || "Never";

	const getTitle = () => {
		if (tool === "ConnectQuickBooksTool") return "Connect QuickBooks";
		if (tool === "DisconnectQuickBooksTool") return "Disconnect QuickBooks";
		return "QuickBooks Sync Status";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance_wallet
					</span>
					<span className="text-xs font-bold text-green-600 tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
					<div className="flex items-center gap-3">
						<div
							className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-slate-300 dark:bg-slate-600"}`}
						></div>
						<span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
							{isConnected ? "Connected" : "Not Connected"}
						</span>
					</div>
					{isConnected && (
						<span className="text-xs text-slate-500 dark:text-slate-400">
							Last Sync: {lastSync}
						</span>
					)}
				</div>

				{tool === "GetSyncStatusTool" && (
					<div className="text-sm text-slate-600 dark:text-slate-400">
						<p>Sync status details:</p>
						<ul className="list-disc pl-5 mt-1 space-y-1">
							<li>
								Customers: {data?.customers_synced ? "Synced" : "Pending"}
							</li>
							<li>Invoices: {data?.invoices_synced ? "Synced" : "Pending"}</li>
						</ul>
					</div>
				)}
			</div>

			{!isExecuted && (
				<div className="p-3 pt-0">
					{tool === "ConnectQuickBooksTool" && !isConnected && (
						<button
							onClick={() => {
								onExecute(tool, {});
								handleConnect();
							}}
							className="w-full bg-[#2CA01C] hover:bg-[#238016] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
						>
							<span>Connect to QuickBooks</span>
							<span className="material-icons-round text-lg">link</span>
						</button>
					)}
					{tool === "DisconnectQuickBooksTool" && isConnected && (
						<button
							onClick={() => onExecute(tool, {})}
							className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
						>
							<span>Disconnect</span>
							<span className="material-icons-round text-lg">link_off</span>
						</button>
					)}
					{tool === "GetSyncStatusTool" && (
						<button
							onClick={() => onExecute(tool, {})}
							className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold py-3 px-4 rounded-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
						>
							<span>Refresh Status</span>
							<span className="material-icons-round text-lg">refresh</span>
						</button>
					)}
				</div>
			)}
		</div>
	);
};

export default QuickBooksCard;

import React from "react";

const QuickBooksCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";
	const isStatus = tool === "GetSyncStatusTool";

	// Default status if not provided
	const isConnected = data?.connected || false;
	const lastSync = data?.last_sync;

	const formatLastSync = (dateString) => {
		if (!dateString) return "Never";
		const date = new Date(dateString);
		return isNaN(date.getTime()) ? dateString : date.toLocaleString();
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 dark:text-green-400 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-600 dark:text-green-400 tracking-wide uppercase">
						QuickBooks Integration
					</span>
				</div>
				{isConnected && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
						<span className="material-icons-round text-xs">link</span>
						CONNECTED
					</span>
				)}
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<div className="flex items-center gap-3">
					<div
						className={`w-12 h-12 rounded-xl flex items-center justify-center ${isConnected ? "bg-green-50 dark:bg-green-900/20" : "bg-gray-50 dark:bg-slate-800/50"}`}
					>
						<span
							className={`material-icons-round text-2xl ${isConnected ? "text-green-600" : "text-gray-400"}`}
						>
							{isConnected ? "sync" : "link_off"}
						</span>
					</div>
					<div>
						<h3 className="font-bold text-slate-900 dark:text-white">
							QuickBooks Online
						</h3>
						<p className="text-xs text-slate-500 dark:text-slate-400">
							{isConnected
								? `Last Synced: ${formatLastSync(lastSync)}`
								: "Not connected to accounting software"}
						</p>
					</div>
				</div>

				{isStatus && isConnected && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 text-sm">
						<div className="flex justify-between items-center mb-1">
							<span className="text-slate-500 dark:text-slate-400">
								Sync Status
							</span>
							<span className="font-bold text-green-600 dark:text-green-400">
								Active
							</span>
						</div>
						<div className="flex justify-between items-center">
							<span className="text-slate-500 dark:text-slate-400">
								Auto-Sync
							</span>
							<span className="font-bold text-slate-700 dark:text-slate-300">
								Daily
							</span>
						</div>
					</div>
				)}
			</div>

			<div className="p-3 pt-0 flex flex-col gap-2">
				{(isConnect || (isStatus && !isConnected)) && !isConnected && (
					<button
						disabled={isExecuted}
						onClick={() => onExecute("ConnectQuickBooksTool", { action: "connect" })}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? "Connection Initiated" : "Connect QuickBooks"}
						<span className="material-icons-round text-lg">login</span>
					</button>
				)}

				{isDisconnect && isConnected && (
					<button
						disabled={isExecuted}
						onClick={() =>
							onExecute("DisconnectQuickBooksTool", { action: "disconnect" })
						}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-red-600 hover:bg-red-700 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? "Disconnected" : "Disconnect QuickBooks"}
						<span className="material-icons-round text-lg">link_off</span>
					</button>
				)}

				{isStatus && isConnected && (
					<button
						disabled={isExecuted}
						onClick={() => onExecute("GetSyncStatusTool", { action: "sync_now" })}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
								: "bg-primary hover:bg-primary-dark text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? "Sync Started" : "Sync Now"}
						<span className="material-icons-round text-lg">sync</span>
					</button>
				)}
			</div>
		</div>
	);
};

export default QuickBooksCard;

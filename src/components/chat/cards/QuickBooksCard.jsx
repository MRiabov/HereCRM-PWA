import React from "react";

const QuickBooksCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";
	const isSyncStatus = tool === "GetSyncStatusTool";

	const getTitle = () => {
		if (isConnect) return "Connect QuickBooks";
		if (isDisconnect) return "Disconnect QuickBooks";
		return "QuickBooks Sync Status";
	};

	const getIcon = () => {
		if (isConnect) return "link";
		if (isDisconnect) return "link_off";
		return "sync";
	};

	const getHeaderColor = () => {
		if (isDisconnect) return "text-red-600";
		return "text-green-600";
	};

	const renderContent = () => {
		if (isConnect) {
			return (
				<p className="text-sm text-slate-600 dark:text-slate-400">
					Connect your QuickBooks Online account to sync customers, invoices, and
					payments.
				</p>
			);
		}
		if (isDisconnect) {
			return (
				<p className="text-sm text-slate-600 dark:text-slate-400">
					Are you sure you want to disconnect your QuickBooks Online account? Syncing will stop immediately.
				</p>
			);
		}
		if (isSyncStatus) {
			return (
				<div className="space-y-3">
					<div className="flex justify-between items-center">
						<span className="text-sm font-medium text-slate-600 dark:text-slate-400">
							Status
						</span>
						<span
							className={`px-2 py-1 rounded text-xs font-bold uppercase ${
								data?.connected
									? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
									: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
							}`}
						>
							{data?.connected ? "Connected" : "Disconnected"}
						</span>
					</div>
					{data?.lastSync && (
						<div className="flex justify-between items-center">
							<span className="text-sm font-medium text-slate-600 dark:text-slate-400">
								Last Sync
							</span>
							<span className="text-sm text-slate-800 dark:text-slate-200">
								{new Date(data.lastSync).toLocaleString()}
							</span>
						</div>
					)}
				</div>
			);
		}
		return null;
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span
						className={`material-icons-round text-xl ${getHeaderColor()}`}
					>
						{getIcon()}
					</span>
					<span
						className={`text-xs font-bold tracking-wide uppercase ${getHeaderColor()}`}
					>
						{getTitle()}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{renderContent()}
			</div>

			<div className="p-3 pt-0">
				{!isSyncStatus || (isSyncStatus && !isExecuted) ? (
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, data)}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: `${isDisconnect ? "bg-red-600 hover:bg-red-700" : "bg-[#2ca01c] hover:bg-[#238a15]"} text-white hover:shadow-lg active:scale-[0.98]`
						}`}
					>
						{isExecuted ? (
							<>
								<span>
									{isConnect
										? "Connection Initiated"
										: isDisconnect
											? "Disconnected"
											: "Status Refreshed"}
								</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>
									{isConnect
										? "Connect to QuickBooks"
										: isDisconnect
											? "Disconnect"
											: "Refresh Status"}
								</span>
								<span className="material-icons-round text-lg">
									{isSyncStatus ? "refresh" : "arrow_forward"}
								</span>
							</>
						)}
					</button>
				) : null}
			</div>
		</div>
	);
};

export default QuickBooksCard;

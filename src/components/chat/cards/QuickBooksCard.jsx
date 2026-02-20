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

	// Assuming data might contain connection status or sync details
	const isConnected = data?.quickbooks_connected || data?.connected || false;
	const lastSync = data?.quickbooks_last_sync || data?.last_sync || "Never";
	const connectUrl = data?.url || data?.connect_url;

	const formatDate = (dateStr) => {
		if (!dateStr || dateStr === "Never") return "Never";
		try {
			return new Date(dateStr).toLocaleString();
		} catch (e) {
			return dateStr;
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-emerald-500 text-sm bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{isConnect && (
					<div className="text-center space-y-3">
						<p className="text-sm text-slate-600 dark:text-slate-300">
							Connect your QuickBooks Online account to sync invoices and customers.
						</p>
						<div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg border border-emerald-100 dark:border-emerald-800/50 flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-300">
							<span className="material-icons-round">link</span>
							<span className="font-semibold">Ready to Connect</span>
						</div>
					</div>
				)}

				{isDisconnect && (
					<div className="text-center space-y-3">
						<p className="text-sm text-slate-600 dark:text-slate-300">
							Are you sure you want to disconnect QuickBooks?
						</p>
						<div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800/50 flex items-center justify-center gap-2 text-red-700 dark:text-red-300">
							<span className="material-icons-round">link_off</span>
							<span className="font-semibold">Disconnect Warning</span>
						</div>
					</div>
				)}

				{isSyncStatus && (
					<div className="space-y-4">
						<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
							<div>
								<p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
									Status
								</p>
								<div className="flex items-center gap-2">
									<div
										className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-500" : "bg-red-500"}`}
									/>
									<p className="text-sm font-bold text-slate-800 dark:text-white">
										{isConnected ? "Connected" : "Disconnected"}
									</p>
								</div>
							</div>
							<div className="text-right">
								<p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
									Last Sync
								</p>
								<p className="text-sm font-medium text-slate-800 dark:text-white">
									{formatDate(lastSync)}
								</p>
							</div>
						</div>
					</div>
				)}
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => {
						if (isConnect && connectUrl) {
							// Open external URL
							window.open(connectUrl, "_blank");
							onExecute(tool, { status: "initiated" });
						} else {
							onExecute(tool, data);
						}
					}}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDisconnect
								? "bg-red-500 hover:bg-red-600 text-white"
								: "bg-emerald-500 hover:bg-emerald-600 text-white"
					}`}
				>
					{isExecuted ? (
						<>
							<span>{isDisconnect ? "Disconnected" : "Processed"}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>
								{isConnect
									? "Connect QuickBooks"
									: isDisconnect
										? "Confirm Disconnect"
										: "Sync Now"}
							</span>
							<span className="material-icons-round text-lg">
								{isConnect ? "login" : isDisconnect ? "logout" : "sync"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

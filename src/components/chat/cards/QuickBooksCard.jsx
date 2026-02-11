const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isConnected = data?.quickbooks_connected || data?.connected || false;
	const lastSync = data?.quickbooks_last_sync || data?.last_sync || "Never";

	const isConnectTool = tool === "ConnectQuickBooksTool";
	const isDisconnectTool = tool === "DisconnectQuickBooksTool";
	const isStatusTool = tool === "GetSyncStatusTool";

	const getTitle = () => {
		if (isConnectTool) return "Connect QuickBooks";
		if (isDisconnectTool) return "Disconnect QuickBooks";
		return "QuickBooks Status";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-emerald-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance_wallet
					</span>
					<span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="flex items-center gap-3">
					<div
						className={`w-10 h-10 rounded-full flex items-center justify-center ${
							isConnected
								? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
								: "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
						}`}
					>
						<span className="material-icons-round text-xl">
							{isConnected ? "link" : "link_off"}
						</span>
					</div>
					<div>
						<p className="font-bold text-slate-800 dark:text-white">
							{isConnected ? "Connected to QuickBooks" : "Not Connected"}
						</p>
						{isConnected && (
							<p className="text-xs text-slate-500">Last synced: {lastSync}</p>
						)}
					</div>
				</div>

				{!isStatusTool && (
					<div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
						{isConnectTool ? (
							<p>
								You are about to be redirected to QuickBooks to authorize the
								connection. This will allow us to sync your customers, invoices,
								and payments.
							</p>
						) : (
							<p>
								Are you sure you want to disconnect? Automatic syncing will stop
								immediately.
							</p>
						)}
					</div>
				)}
			</div>

			{!isStatusTool && (
				<div className="p-3 pt-0">
					<button
						type="button"
						disabled={isExecuted}
						onClick={() => onExecute(tool, {})}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: isConnectTool
									? "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>{isConnectTool ? "Redirecting..." : "Disconnected"}</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>
									{isConnectTool ? "Connect Now" : "Confirm Disconnect"}
								</span>
								<span className="material-icons-round text-lg">
									{isConnectTool ? "open_in_new" : "broken_image"}
								</span>
							</>
						)}
					</button>
				</div>
			)}
		</div>
	);
};

export default QuickBooksCard;

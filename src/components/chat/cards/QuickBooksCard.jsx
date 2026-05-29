import React from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";
	const isStatus = tool === "GetSyncStatusTool";

	const handleConnect = async () => {
		try {
			// In a real scenario, this would likely open a new window or redirect
			// We can use the api service to get the auth URL
			const response = await api.getQBConnectUrl();
			if (response && response.url) {
				window.open(response.url, "_blank");
				onExecute(tool, { status: "initiated" });
			} else {
				console.error("No connect URL returned");
			}
		} catch (e) {
			console.error("Failed to get QB connect URL", e);
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-600 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Processed <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				<div className="flex flex-col items-center text-center space-y-3">
					<img
						src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/QuickBooks_Logo.svg/1200px-QuickBooks_Logo.svg.png"
						alt="QuickBooks"
						className="h-8 object-contain mb-2"
					/>

					{isConnect && (
						<p className="text-sm text-slate-600 dark:text-slate-300">
							Connect your QuickBooks Online account to sync invoices, customers,
							and payments automatically.
						</p>
					)}

					{isDisconnect && (
						<div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-900/50">
							<p className="text-sm font-semibold text-red-600 dark:text-red-400">
								Disconnect QuickBooks?
							</p>
							<p className="text-xs text-red-500 mt-1">
								Automatic syncing will stop immediately. Existing data will remain.
							</p>
						</div>
					)}

					{isStatus && (
						<div className="w-full space-y-3">
							<div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800/50 rounded">
								<span className="text-sm text-slate-500">Connection</span>
								<span
									className={`text-xs font-bold px-2 py-1 rounded ${
										data?.connected
											? "bg-green-100 text-green-700"
											: "bg-slate-200 text-slate-500"
									}`}
								>
									{data?.connected ? "ACTIVE" : "INACTIVE"}
								</span>
							</div>
							<div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800/50 rounded">
								<span className="text-sm text-slate-500">Last Sync</span>
								<span className="text-sm font-medium text-slate-800 dark:text-white">
									{data?.last_sync
										? new Date(data.last_sync).toLocaleString()
										: "Never"}
								</span>
							</div>
							<div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800/50 rounded">
								<span className="text-sm text-slate-500">Sync Status</span>
								<span className="text-sm font-medium text-slate-800 dark:text-white uppercase">
									{data?.status || "IDLE"}
								</span>
							</div>
						</div>
					)}
				</div>
			</div>

			<div className="p-3 pt-0">
				{isConnect ? (
					<button
						disabled={isExecuted}
						onClick={handleConnect}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: "bg-[#2CA01C] hover:bg-[#238016] text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>Connected</span>
								<span className="material-icons-round text-lg">check_circle</span>
							</>
						) : (
							<>
								<span>Connect QuickBooks</span>
								<span className="material-icons-round text-lg">login</span>
							</>
						)}
					</button>
				) : (
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, {})}
						className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: isDisconnect
									? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
									: "bg-slate-100 hover:bg-slate-200 text-slate-700 hover:shadow"
						}`}
					>
						{isExecuted ? (
							<>
								<span>{isDisconnect ? "Disconnected" : "Refreshed"}</span>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
							</>
						) : (
							<>
								<span>{isDisconnect ? "Confirm Disconnect" : "Sync Now"}</span>
								<span className="material-icons-round text-lg">
									{isDisconnect ? "link_off" : "sync"}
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

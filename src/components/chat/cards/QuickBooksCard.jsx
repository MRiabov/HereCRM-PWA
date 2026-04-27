import { api } from "../../../services/api";

const QuickBooksCard = ({
	tool = "ConnectQuickBooksTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const handleConnect = async () => {
		try {
			const { url } = await api.getQBConnectUrl();
			if (url) {
				window.location.href = url;
			} else {
				console.error("No URL returned for QuickBooks connection");
			}
		} catch (error) {
			console.error("Failed to get QuickBooks connection URL:", error);
		}
	};

	const renderContent = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return (
					<>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-500">
								<span className="material-icons-round text-xl">
									account_balance
								</span>
							</div>
							<div>
								<h4 className="text-sm font-bold text-slate-800 dark:text-white">
									Connect QuickBooks
								</h4>
								<p className="text-xs text-slate-500 dark:text-slate-400">
									Link your QuickBooks account to sync invoices and payments.
								</p>
							</div>
						</div>
						<div className="mt-4">
							<button
								type="button"
								onClick={handleConnect}
								disabled={isExecuted}
								className={`w-full py-2.5 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
									isExecuted
										? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
										: "bg-green-600 hover:bg-green-700 text-white shadow-md active:scale-[0.98]"
								}`}
							>
								{isExecuted ? "Connection Initiated" : "Connect Account"}
								{!isExecuted && (
									<span className="material-icons-round text-sm">
										open_in_new
									</span>
								)}
							</button>
						</div>
					</>
				);

			case "DisconnectQuickBooksTool":
				return (
					<>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500">
								<span className="material-icons-round text-xl">link_off</span>
							</div>
							<div>
								<h4 className="text-sm font-bold text-slate-800 dark:text-white">
									Disconnect QuickBooks
								</h4>
								<p className="text-xs text-slate-500 dark:text-slate-400">
									Stop syncing invoices and payments with QuickBooks.
								</p>
							</div>
						</div>
						<div className="mt-4 flex gap-2">
							<button
								type="button"
								onClick={() => onExecute(tool, data)}
								disabled={isExecuted}
								className={`w-full py-2.5 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
									isExecuted
										? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
										: "bg-red-500 hover:bg-red-600 text-white shadow-md active:scale-[0.98]"
								}`}
							>
								{isExecuted ? "Disconnected" : "Confirm Disconnect"}
							</button>
						</div>
					</>
				);

			case "GetSyncStatusTool":
				return (
					<>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary">
								<span className="material-icons-round text-xl">sync</span>
							</div>
							<div>
								<h4 className="text-sm font-bold text-slate-800 dark:text-white">
									QuickBooks Sync Status
								</h4>
								<p className="text-xs text-slate-500 dark:text-slate-400">
									Check the current synchronization status.
								</p>
							</div>
						</div>
						<div className="mt-4 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
							<pre className="text-xs text-slate-700 dark:text-slate-300 overflow-auto whitespace-pre-wrap">
								{JSON.stringify(data, null, 2)}
							</pre>
						</div>
						<div className="mt-4">
							<button
								type="button"
								onClick={() => onExecute(tool, data)}
								disabled={isExecuted}
								className={`w-full py-2.5 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
									isExecuted
										? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default"
										: "bg-primary hover:bg-blue-600 text-white shadow-md active:scale-[0.98]"
								}`}
							>
								{isExecuted ? "Status Checked" : "Refresh Status"}
							</button>
						</div>
					</>
				);

			default:
				return null;
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						integration_instructions
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						QuickBooks Integration
					</span>
				</div>
				{isExecuted && (
					<span className="material-icons-round text-green-500 text-sm">
						check_circle
					</span>
				)}
			</div>
			<div className="p-4">{renderContent()}</div>
		</div>
	);
};

export default QuickBooksCard;

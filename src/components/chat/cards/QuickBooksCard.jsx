import React from "react";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const handleExecute = () => {
		onExecute(tool, data);
	};

	if (tool === "ConnectQuickBooksTool") {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="p-4 space-y-3 flex flex-col items-center">
					{/* Use a simple text header instead of external image to be safe */}
					<div className="flex items-center gap-2 mb-2">
						<span className="material-icons-round text-3xl text-[#2CA01C]">account_balance_wallet</span>
						<h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg">
							QuickBooks
						</h3>
					</div>
					<p className="text-sm text-center text-slate-600 dark:text-slate-400">
						Sync your customers, invoices, and payments automatically.
					</p>
					{!isExecuted && (
						<button
							onClick={handleExecute}
							className="w-full bg-[#2CA01C] hover:bg-[#238016] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
						>
							<span>Connect Now</span>
							<span className="material-icons-round text-lg">link</span>
						</button>
					)}
				</div>
			</div>
		);
	}

	if (tool === "DisconnectQuickBooksTool") {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="p-4 space-y-3">
					<h3 className="font-bold text-red-500">Disconnect QuickBooks?</h3>
					<p className="text-sm text-slate-600 dark:text-slate-400">
						Are you sure you want to disconnect? Syncing will stop immediately.
					</p>
					{!isExecuted && (
						<button
							onClick={handleExecute}
							className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
						>
							Confirm Disconnect
						</button>
					)}
				</div>
			</div>
		);
	}

	// GetSyncStatusTool
	const { status, lastSync, details } = data || {};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						sync
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						QuickBooks Status
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="flex justify-between items-center">
					<span className="text-sm text-slate-500">Status</span>
					<span
						className={`text-sm font-bold ${
							status === "CONNECTED" ? "text-green-500" : "text-red-500"
						}`}
					>
						{status || "UNKNOWN"}
					</span>
				</div>
				{lastSync && (
					<div className="flex justify-between items-center">
						<span className="text-sm text-slate-500">Last Sync</span>
						<span className="text-sm font-medium">{lastSync}</span>
					</div>
				)}
				{details && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
						{details}
					</div>
				)}
			</div>
			{!isExecuted && (
				<div className="p-3 pt-0">
					<button
						onClick={handleExecute}
						className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Refresh Status</span>
						<span className="material-icons-round text-lg">refresh</span>
					</button>
				</div>
			)}
		</div>
	);
};

export default QuickBooksCard;

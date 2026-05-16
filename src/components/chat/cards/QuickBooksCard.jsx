import React from "react";

const QuickBooksCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";

	const getTitle = () => {
		if (isConnect) return "Connect QuickBooks";
		if (isDisconnect) return "Disconnect QuickBooks";
		return "QuickBooks Sync Status";
	};

	const getDescription = () => {
		if (isConnect) return "Link your QuickBooks Online account to sync invoices and customers.";
		if (isDisconnect) return "Disconnect your QuickBooks Online account. Syncing will stop.";
		return "Check the status of your data synchronization with QuickBooks.";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-600 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						{isConnect ? "Initiated" : isDisconnect ? "Disconnected" : "Checked"}
					</span>
				)}
			</div>

			<div className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<div className="flex flex-col items-center text-center py-2">
					<img
						src="https://cdn.worldvectorlogo.com/logos/quickbooks-1.svg"
						alt="QuickBooks"
						className="h-10 mb-3"
						onError={(e) => {
							e.target.style.display = 'none';
							// Show the fallback icon which is the next element
							if (e.target.nextElementSibling) {
								e.target.nextElementSibling.classList.remove('hidden');
							}
						}}
					/>
					<span className="material-icons-round text-4xl text-green-600 mb-2 hidden">
						account_balance
					</span>

					<h3 className="font-semibold text-slate-800 dark:text-white mb-1">
						{getTitle()}
					</h3>
					<p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
						{getDescription()}
					</p>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDisconnect
								? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
								: "bg-[#2CA01C] hover:bg-[#238016] text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>Processed</span>
					) : (
						<>
							<span>
								{isConnect ? "Connect Now" : isDisconnect ? "Disconnect" : "Check Status"}
							</span>
							<span className="material-icons-round text-lg">
								{isDisconnect ? "link_off" : isConnect ? "link" : "sync"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

import React from "react";

const SendInvoiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const customerName = data?.customer_name || "the customer";

	if (isExecuted) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-green-100 dark:border-green-900/30 overflow-hidden w-full mt-2">
				<div className="p-4 flex items-center gap-3">
					<div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
						<span className="material-icons-round">check_circle</span>
					</div>
					<div>
						<h3 className="text-sm font-bold text-slate-800 dark:text-white">
							Invoice Sent
						</h3>
						<p className="text-xs text-slate-500">
							Invoice has been sent to {customerName}.
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						send
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						Send Invoice
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
					<div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
						<span className="material-icons-round text-sm">person</span>
					</div>
					<div>
						<p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
							Recipient
						</p>
						<p className="text-sm font-semibold text-slate-800 dark:text-white">
							{customerName}
						</p>
					</div>
				</div>
				{/* Maybe show amount if available */}
				{data?.amount && (
					<div className="flex justify-between items-center px-2">
						<span className="text-sm text-slate-500">Amount</span>
						<span className="text-lg font-bold text-slate-800 dark:text-white">
							${data.amount}
						</span>
					</div>
				)}

				<button
					onClick={() => onExecute(tool, data)}
					className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>Send Invoice</span>
					<span className="material-icons-round text-lg">send</span>
				</button>
			</div>
		</div>
	);
};

export default SendInvoiceCard;

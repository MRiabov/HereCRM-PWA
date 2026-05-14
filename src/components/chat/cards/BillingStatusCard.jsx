import React from "react";

const BillingStatusCard = ({ tool, data, onExecute, isExecuted }) => {
	const { plan, status, nextPayment, amount } = data || {};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						receipt
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="grid grid-cols-2 gap-4">
					<div className="flex flex-col">
						<span className="text-xs text-slate-500 uppercase tracking-wide">Plan</span>
						<span className="font-bold text-lg text-slate-800 dark:text-slate-100">{plan || "Free"}</span>
					</div>
					<div className="flex flex-col text-right">
						<span className="text-xs text-slate-500 uppercase tracking-wide">Status</span>
						<span className={`font-bold text-lg ${status === 'Active' ? 'text-green-500' : 'text-slate-500'}`}>{status || "Active"}</span>
					</div>
				</div>

				<div className="border-t border-slate-100 dark:border-slate-700 pt-3">
					<div className="flex justify-between items-center mb-1">
						<span className="text-sm text-slate-600 dark:text-slate-400">Next Payment</span>
						<span className="text-sm font-medium">{nextPayment || "N/A"}</span>
					</div>
					<div className="flex justify-between items-center">
						<span className="text-sm text-slate-600 dark:text-slate-400">Amount</span>
						<span className="text-sm font-medium">{amount ? `$${amount}` : "N/A"}</span>
					</div>
				</div>
			</div>
			{!isExecuted && (
				<div className="p-3 pt-0">
					<button
						onClick={() => onExecute(tool, data)}
						className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-3 px-4 rounded-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>Manage Billing</span>
						<span className="material-icons-round text-lg">open_in_new</span>
					</button>
				</div>
			)}
		</div>
	);
};

export default BillingStatusCard;

import React from "react";

const BillingStatusCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-purple-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-500 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						credit_card
					</span>
					<span className="text-xs font-bold text-purple-500 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						Requested
					</span>
				)}
			</div>

			<div className={`p-6 text-center ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
					<span className="material-icons-round text-3xl text-purple-500">
						account_balance_wallet
					</span>
				</div>
				<h3 className="text-slate-800 dark:text-white font-semibold mb-2">
					View Subscription Details
				</h3>
				<p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
					{isExecuted
						? "Fetching your current billing plan, seat usage, and payment status..."
						: "Check your current plan, active seats, and next billing date."}
				</p>
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>Checking...</span>
					) : (
						<>
							<span>Check Status</span>
							<span className="material-icons-round text-lg">arrow_forward</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default BillingStatusCard;

import React from "react";

const BillingStatusCard = ({ tool, data, onExecute, isExecuted = false }) => {
	// data should contain seat_count, stripe_connected, etc.
	const {
		seat_count = 0,
		stripe_connected = false,
		billing_cycle_anchor,
	} = data || {};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-600 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						receipt_long
					</span>
					<span className="text-xs font-bold text-purple-600 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Refreshed <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
					<div className="flex items-center gap-3">
						<span className="material-icons-round text-slate-400">people</span>
						<div>
							<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
								Active Seats
							</p>
							<p className="text-xs text-slate-500">Currently billable users</p>
						</div>
					</div>
					<span className="text-xl font-bold text-slate-900 dark:text-white">
						{seat_count}
					</span>
				</div>

				<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
					<div className="flex items-center gap-3">
						<span className="material-icons-round text-slate-400">
							credit_card
						</span>
						<div>
							<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
								Payment Method
							</p>
							<p className="text-xs text-slate-500">Stripe Integration</p>
						</div>
					</div>
					<span
						className={`px-2 py-1 rounded text-xs font-bold ${
							stripe_connected
								? "bg-green-100 text-green-700"
								: "bg-amber-100 text-amber-700"
						}`}
					>
						{stripe_connected ? "Connected" : "Not Setup"}
					</span>
				</div>

				{billing_cycle_anchor && (
					<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
						<div className="flex items-center gap-3">
							<span className="material-icons-round text-slate-400">event</span>
							<div>
								<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
									Next Invoice
								</p>
								<p className="text-xs text-slate-500">Billing cycle renews</p>
							</div>
						</div>
						<span className="text-sm font-medium text-slate-900 dark:text-white">
							{new Date(billing_cycle_anchor).toLocaleDateString()}
						</span>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, {})}
					className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold py-3 px-4 rounded-lg shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
				>
					<span>Refresh Status</span>
					<span className="material-icons-round text-lg">refresh</span>
				</button>
			</div>
		</div>
	);
};

export default BillingStatusCard;

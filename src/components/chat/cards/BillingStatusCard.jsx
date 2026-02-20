import React from "react";

const BillingStatusCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	// Assuming data might contain subscription info or business settings
	const seatCount = data?.seat_count || data?.seats || 1;
	const isStripeConnected = data?.stripe_connected || false;
	const billingCycle = data?.billing_cycle_anchor || "Unknown";
	const planName = data?.plan_name || "Standard Plan";

	const formatDate = (dateStr) => {
		if (!dateStr || dateStr === "Unknown") return "Unknown";
		try {
			return new Date(dateStr).toLocaleDateString();
		} catch (e) {
			return dateStr;
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-blue-500 text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						receipt_long
					</span>
					<span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
					<div>
						<p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
							Current Plan
						</p>
						<p className="text-lg font-bold text-slate-800 dark:text-white">
							{planName}
						</p>
					</div>
					<div className="text-right">
						<p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
							Seats
						</p>
						<p className="text-lg font-bold text-slate-800 dark:text-white">
							{seatCount}
						</p>
					</div>
				</div>

				<div className="space-y-2">
					<div className="flex justify-between items-center text-sm">
						<span className="text-slate-600 dark:text-slate-400">
							Payment Method
						</span>
						<span
							className={`font-semibold ${isStripeConnected ? "text-emerald-600" : "text-slate-400"}`}
						>
							{isStripeConnected ? "Connected" : "Not Connected"}
						</span>
					</div>
					<div className="flex justify-between items-center text-sm">
						<span className="text-slate-600 dark:text-slate-400">
							Next Billing Date
						</span>
						<span className="font-semibold text-slate-800 dark:text-white">
							{formatDate(billingCycle)}
						</span>
					</div>
				</div>
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, data)} // Maybe refresh or manage billing
					className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
				>
					<span>Manage Subscription</span>
					<span className="material-icons-round text-lg">launch</span>
				</button>
			</div>
		</div>
	);
};

export default BillingStatusCard;

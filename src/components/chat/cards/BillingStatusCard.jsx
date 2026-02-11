const BillingStatusCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const seatCount = data?.seat_count || 1;
	const isConnected = data?.stripe_connected || false;
	const billingAnchor = data?.billing_cycle_anchor
		? new Date(data.billing_cycle_anchor).toLocaleDateString()
		: "Unknown";
	const plan = data?.plan || "Standard Plan";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-600 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						payments
					</span>
					<span className="text-xs font-bold text-purple-700 dark:text-purple-400 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
				<button
					type="button"
					disabled={isExecuted}
					onClick={() => onExecute(tool, { action: "manage_billing" })}
					className={`text-xs font-medium transition-colors flex items-center gap-1 ${
						isExecuted
							? "text-slate-400 cursor-default"
							: "text-slate-500 hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
					}`}
				>
					{isExecuted ? "Viewed" : "Manage"}{" "}
					<span className="material-icons-round text-[14px]">open_in_new</span>
				</button>
			</div>

			<div className="p-4 space-y-4">
				<div className="flex items-center gap-4">
					<div className="w-12 h-12 rounded-full bg-purple-50 dark:bg-slate-700 flex items-center justify-center text-purple-500">
						<span className="material-icons-round text-2xl">credit_card</span>
					</div>
					<div>
						<h3 className="text-base font-bold text-slate-800 dark:text-white">
							{plan}
						</h3>
						<p
							className={`text-xs font-semibold ${isConnected ? "text-green-600" : "text-amber-500"}`}
						>
							{isConnected
								? "• Active & Connected"
								: "• Payment Method Required"}
						</p>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-3 mt-4">
					<div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
						<p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
							Seats
						</p>
						<p className="text-lg font-bold text-slate-800 dark:text-white">
							{seatCount}
						</p>
					</div>
					<div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
						<p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
							Next Bill
						</p>
						<p className="text-sm font-bold text-slate-800 dark:text-white mt-1">
							{billingAnchor}
						</p>
					</div>
				</div>

				<div className="bg-purple-50 dark:bg-purple-900/10 p-3 rounded-lg border border-purple-100 dark:border-purple-800/30">
					<div className="flex items-start gap-2">
						<span className="material-icons-round text-purple-500 text-lg mt-0.5">
							info
						</span>
						<p className="text-xs text-purple-800 dark:text-purple-300">
							Need to add more seats or change your plan? Visit the full billing
							dashboard.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BillingStatusCard;

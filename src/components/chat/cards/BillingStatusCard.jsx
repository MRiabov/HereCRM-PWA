import React, { useEffect, useState } from "react";
import { api } from "../../../services/api";

const BillingStatusCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [info, setInfo] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const loadInfo = async () => {
			try {
				const businessInfo = await api.getBusinessInfo();
				setInfo(businessInfo);
			} catch (_err) {
				setError("Failed to load billing info");
			} finally {
				setLoading(false);
			}
		};
		loadInfo();
	}, []);

	const handleManage = async () => {
		try {
			// Redirect to Stripe portal or similar
			// Assuming createCheckoutSession returns a url for management
			const { url } = await api.createCheckoutSession({ mode: "portal" });
			window.location.href = url;
		} catch (_err) {
			setError("Failed to open billing portal");
		}
	};

	if (loading) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card p-4 animate-pulse">
				<div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
				<div className="h-20 bg-slate-100 dark:bg-slate-800 rounded"></div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-violet-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-violet-600 text-sm bg-violet-100 dark:bg-violet-900/30 p-1 rounded-md">
						credit_card
					</span>
					<span className="text-xs font-bold text-violet-600 tracking-wide uppercase">
						Billing & Subscription
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 rounded text-xs">
						{error}
					</div>
				)}

				<div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col items-center">
					<p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
						Current Plan
					</p>
					<p className="text-xl font-bold text-slate-800 dark:text-white mb-2">
						{info?.subscription_plan || "Free Tier"}
					</p>
					<div className="flex items-center gap-2">
						<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
						<span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 uppercase">
							Active
						</span>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-3">
					<div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded border border-slate-100 dark:border-slate-700">
						<p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
							Next Invoice
						</p>
						<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
							{info?.next_billing_date
								? new Date(info.next_billing_date).toLocaleDateString()
								: "N/A"}
						</p>
					</div>
					<div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded border border-slate-100 dark:border-slate-700">
						<p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
							Amount
						</p>
						<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
							{info?.subscription_amount
								? `$${info.subscription_amount}`
								: "$0.00"}
						</p>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted}
					onClick={handleManage}
					className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>Manage Subscription</span>
					<span className="material-icons-round text-lg">open_in_new</span>
				</button>
			</div>
		</div>
	);
};

export default BillingStatusCard;

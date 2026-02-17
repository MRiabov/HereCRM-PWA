import React from "react";

const BillingStatusCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const plan = data?.plan || "Free";
    const seats = data?.seats || 1;
    const credits = data?.credits || 0;
    const addons = data?.addons || [];
    const status = data?.status || "Active";
    const nextBillDate = data?.next_bill_date;

    // Helper to format date
    const formatDate = (dateStr) => {
        if (!dateStr) return "N/A";
        try {
            return new Date(dateStr).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            return dateStr;
        }
    };

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-emerald-900/30 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-emerald-500 text-sm bg-emerald-100 dark:bg-emerald-900/50 p-1 rounded-md">
						receipt_long
					</span>
					<span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">
						Billing Status
					</span>
				</div>
                 <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    status === "Active"
                        ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400"
                }`}>
                    {status}
                </span>
			</div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Current Plan</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-white">{plan}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Seats</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-white">{seats}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                         <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Messaging Credits</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-white">{credits}</p>
                    </div>
                     <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                         <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Next Bill</p>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mt-1">{formatDate(nextBillDate)}</p>
                    </div>
                </div>

                <div>
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                        Active Addons
                    </p>
                    {addons && addons.length > 0 ? (
                        <div className="space-y-2">
                            {addons.map((addon, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                                    <span className="material-icons-round text-emerald-500 text-sm">check_circle</span>
                                    <span>{addon}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic">No active addons.</p>
                    )}
                </div>
			</div>

             <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-700 text-center">
                <p className="text-xs text-slate-500">
                    To upgrade or manage subscription, type "Upgrade plan" or "Manage addons".
                </p>
            </div>
		</div>
	);
};

export default BillingStatusCard;

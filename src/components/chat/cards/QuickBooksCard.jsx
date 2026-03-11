import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const [isLoading, setIsLoading] = useState(false);

	const handleConnect = async () => {
		try {
			setIsLoading(true);
			const { url } = await api.getQBConnectUrl();
			if (url) {
				window.location.href = url;
			}
		} catch (error) {
			console.error("Failed to get QuickBooks connect URL:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleAction = async () => {
		if (tool === "ConnectQuickBooksTool") {
			await handleConnect();
		} else {
			onExecute(tool, data);
		}
	};

	let title = "QuickBooks Integration";
	let icon = "account_balance";
	let description = "Manage your QuickBooks connection and sync status.";
	let buttonText = "Execute";

	if (tool === "ConnectQuickBooksTool") {
		title = "Connect QuickBooks";
		icon = "link";
		description = "Connect your account to synchronize invoices and payments automatically.";
		buttonText = "Connect Account";
	} else if (tool === "DisconnectQuickBooksTool") {
		title = "Disconnect QuickBooks";
		icon = "link_off";
		description = "Disconnect your currently linked QuickBooks account. This will stop automatic syncing.";
		buttonText = "Disconnect";
	} else if (tool === "GetSyncStatusTool") {
		title = "QuickBooks Sync Status";
		icon = "sync";
		description = "Check the current synchronization status with QuickBooks Online.";
		buttonText = "Check Status";
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 dark:text-green-500 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						{icon}
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-500 tracking-wide uppercase">
						{title}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{description}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-40 text-slate-600 dark:text-slate-400">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={handleAction}
					disabled={isExecuted || isLoading}
					type="button"
					className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					{isLoading ? (
						<span className="material-icons-round text-lg animate-spin">refresh</span>
					) : (
						<span className="material-icons-round text-lg">{isExecuted ? "check" : "play_arrow"}</span>
					)}
					<span>{isExecuted ? "Executed" : isLoading ? "Processing..." : buttonText}</span>
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

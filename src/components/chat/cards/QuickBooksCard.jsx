import { useState } from "react";
import { api } from "../../../services/api";
import { useToast } from "../../../context/ToastContext";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const { showToast } = useToast();
	const [isLoading, setIsLoading] = useState(false);

	const handleConnect = () => {
		try {
			setIsLoading(true);
			window.location.href = api.getQBConnectUrl();
		} catch (error) {
			console.error("Failed to redirect to QuickBooks:", error);
			showToast("Failed to connect to QuickBooks", "error");
			setIsLoading(false);
		}
	};

	const handleExecute = () => {
		if (tool === "ConnectQuickBooksTool") {
			handleConnect();
		} else {
			onExecute(tool, data);
		}
	};

	let title = "QuickBooks Integration";
	let description = "Manage your QuickBooks connection.";
	let buttonText = "Execute";
	let icon = "account_balance";

	if (tool === "ConnectQuickBooksTool") {
		title = "Connect to QuickBooks";
		description = "Link your QuickBooks account to sync customers, invoices, and payments automatically.";
		buttonText = "Connect QuickBooks";
		icon = "link";
	} else if (tool === "DisconnectQuickBooksTool") {
		title = "Disconnect QuickBooks";
		description = "Disconnect your currently linked QuickBooks account. This will stop all automatic syncing.";
		buttonText = "Disconnect";
		icon = "link_off";
	} else if (tool === "GetSyncStatusTool") {
		title = "QuickBooks Sync Status";
		description = "Check the current status of your QuickBooks synchronization.";
		buttonText = "Check Status";
		icon = "sync";
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 dark:text-green-400 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						{icon}
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-400 tracking-wide uppercase">
						{title}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<div className="flex items-start gap-3">
					<div className="mt-1 bg-green-100 dark:bg-green-900/30 p-2 rounded-full">
						<span className="material-icons-round text-green-600 dark:text-green-400 text-xl">
							account_balance_wallet
						</span>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-text-main dark:text-text-dark-main">
							{title}
						</h3>
						<p className="text-sm text-text-secondary dark:text-text-dark-secondary mt-1 leading-relaxed">
							{description}
						</p>
					</div>
				</div>
			</div>

			{!isExecuted && (
				<div className="p-3 pt-0 border-t border-border-light dark:border-border-dark mt-2 pt-3">
					<button
						type="button"
						onClick={handleExecute}
						disabled={isLoading}
						className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg shadow-sm transition-colors duration-200 font-medium ${
							tool === "DisconnectQuickBooksTool"
								? "bg-red-600 hover:bg-red-700"
								: "bg-green-600 hover:bg-green-700"
						} text-white ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
					>
						{isLoading ? (
							<span className="material-icons-round animate-spin text-lg">
								refresh
							</span>
						) : (
							<>
								<span>{buttonText}</span>
								<span className="material-icons-round text-lg">
									{tool === "ConnectQuickBooksTool" ? "open_in_new" : "play_arrow"}
								</span>
							</>
						)}
					</button>
				</div>
			)}
			{isExecuted && (
				<div className="p-3 pt-0 border-t border-border-light dark:border-border-dark mt-2 pt-3 flex justify-center">
					<span className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
						<span className="material-icons-round text-sm">check_circle</span>
						Action Executed
					</span>
				</div>
			)}
		</div>
	);
};

export default QuickBooksCard;

import React from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const handleConnect = async () => {
		try {
			const url = await api.getQBConnectUrl();
			window.location.href = url;
		} catch (error) {
			console.error("Failed to get QuickBooks connect URL:", error);
			if (onExecute) {
				onExecute(tool, { error: error.message || "Failed to connect" });
			}
		}
	};

	const handleExecute = () => {
		if (tool === "ConnectQuickBooksTool") {
			handleConnect();
		} else if (onExecute) {
			onExecute(tool, data);
		}
	};

	const getToolInfo = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return {
					title: "Connect QuickBooks",
					description: "Connect your QuickBooks account to sync invoices and expenses.",
					buttonText: "Connect to QuickBooks",
					icon: "account_balance",
					styles: {
						gradient: "from-green-50 dark:from-green-900/20",
						text: "text-green-600 dark:text-green-400",
						bg: "bg-green-100 dark:bg-green-900/30",
						buttonBg: "bg-green-600 hover:bg-green-700"
					}
				};
			case "DisconnectQuickBooksTool":
				return {
					title: "Disconnect QuickBooks",
					description: "Disconnect your currently linked QuickBooks account.",
					buttonText: "Disconnect Account",
					icon: "link_off",
					styles: {
						gradient: "from-red-50 dark:from-red-900/20",
						text: "text-red-600 dark:text-red-400",
						bg: "bg-red-100 dark:bg-red-900/30",
						buttonBg: "bg-red-600 hover:bg-red-700"
					}
				};
			case "GetSyncStatusTool":
				return {
					title: "Sync Status",
					description: "Check the current synchronization status with QuickBooks.",
					buttonText: "Check Status",
					icon: "sync",
					styles: {
						gradient: "from-blue-50 dark:from-blue-900/20",
						text: "text-blue-600 dark:text-blue-400",
						bg: "bg-blue-100 dark:bg-blue-900/30",
						buttonBg: "bg-blue-600 hover:bg-blue-700"
					}
				};
			default:
				return {
					title: tool.replace("Tool", ""),
					description: "Execute QuickBooks action.",
					buttonText: "Execute Action",
					icon: "settings",
					styles: {
						gradient: "from-slate-50 dark:from-slate-900/20",
						text: "text-slate-600 dark:text-slate-400",
						bg: "bg-slate-100 dark:bg-slate-900/30",
						buttonBg: "bg-slate-600 hover:bg-slate-700"
					}
				};
		}
	};

	const info = getToolInfo();
	const { styles } = info;

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`bg-gradient-to-r ${styles.gradient} to-white dark:to-surface-dark px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center`}>
				<div className="flex items-center gap-2">
					<span className={`material-icons-round ${styles.text} text-sm ${styles.bg} p-1 rounded-md`}>
						{info.icon}
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{info.title}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{info.description}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={handleExecute}
					disabled={isExecuted && tool !== "ConnectQuickBooksTool"}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
						isExecuted && tool !== "ConnectQuickBooksTool"
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed shadow-none"
							: `${styles.buttonBg} text-white hover:shadow-lg`
					}`}
				>
					<span>
						{isExecuted && tool !== "ConnectQuickBooksTool" ? "Executed" : info.buttonText}
					</span>
					{(!isExecuted || tool === "ConnectQuickBooksTool") && (
						<span className="material-icons-round text-lg">play_arrow</span>
					)}
					{isExecuted && tool !== "ConnectQuickBooksTool" && (
						<span className="material-icons-round text-lg">check_circle</span>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;
import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({
	tool = "ConnectQuickBooksTool",
	data,
	onExecute,
}) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const handleConnect = async () => {
		setIsLoading(true);
		setError(null);
		try {
			const response = await api.getQBConnectUrl();
			if (response && response.url) {
				window.location.href = response.url;
			} else {
				throw new Error("Invalid URL returned from API");
			}
		} catch (err) {
			setError(err.message || "Failed to get connection URL");
			setIsLoading(false);
		}
	};

	const handleAction = () => {
		if (tool === "ConnectQuickBooksTool") {
			handleConnect();
		} else {
			if (onExecute) onExecute(tool, data);
		}
	};

	const getCardContent = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return {
					title: "Connect QuickBooks",
					icon: "account_balance",
					description: "Connect your QuickBooks account to sync invoices, payments, and customers automatically.",
					buttonText: "Connect QuickBooks",
					buttonIcon: "link",
					bgColor: "bg-blue-50 dark:bg-blue-950/20",
					borderColor: "border-blue-100 dark:border-blue-900/30",
					iconBg: "bg-blue-500",
					textColor: "text-blue-700 dark:text-blue-400"
				};
			case "DisconnectQuickBooksTool":
				return {
					title: "Disconnect QuickBooks",
					icon: "link_off",
					description: "Disconnect your QuickBooks account. This will stop future syncing but will not delete any previously synced data.",
					buttonText: "Disconnect Account",
					buttonIcon: "link_off",
					bgColor: "bg-red-50 dark:bg-red-950/20",
					borderColor: "border-red-100 dark:border-red-900/30",
					iconBg: "bg-red-500",
					textColor: "text-red-700 dark:text-red-400"
				};
			case "GetSyncStatusTool":
				return {
					title: "QuickBooks Sync Status",
					icon: "sync",
					description: "Check the current synchronization status between your account and QuickBooks.",
					buttonText: "Check Status",
					buttonIcon: "sync",
					bgColor: "bg-green-50 dark:bg-green-950/20",
					borderColor: "border-green-100 dark:border-green-900/30",
					iconBg: "bg-green-500",
					textColor: "text-green-700 dark:text-green-400"
				};
			default:
				return {
					title: "QuickBooks Action",
					icon: "build",
					description: "Perform a QuickBooks related action.",
					buttonText: "Execute Action",
					buttonIcon: "play_arrow",
					bgColor: "bg-gray-50 dark:bg-gray-950/20",
					borderColor: "border-gray-100 dark:border-gray-900/30",
					iconBg: "bg-gray-500",
					textColor: "text-gray-700 dark:text-gray-400"
				};
		}
	};

	const content = getCardContent();

	return (
		<div className={`w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border ${content.borderColor} mt-2`}>
			<div className={`p-4 ${content.bgColor} flex items-center gap-3 border-b ${content.borderColor}`}>
				<div className={`w-8 h-8 rounded-lg ${content.iconBg} flex items-center justify-center text-white`}>
					<span className="material-icons-round text-lg">{content.icon}</span>
				</div>
				<h3 className={`font-bold ${content.textColor} text-sm tracking-tight`}>
					{content.title}
				</h3>
			</div>
			<div className="p-5">
				<p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
					{content.description}
				</p>
				{error && (
					<div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
						{error}
					</div>
				)}
				<div className="space-y-2">
					<button
						onClick={handleAction}
						disabled={isLoading}
						className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
					>
						{isLoading ? (
							<span className="material-icons-round text-lg animate-spin">refresh</span>
						) : (
							<span className="material-icons-round text-lg">{content.buttonIcon}</span>
						)}{" "}
						{isLoading ? "Processing..." : content.buttonText}
					</button>
				</div>
			</div>
		</div>
	);
};

export default QuickBooksCard;

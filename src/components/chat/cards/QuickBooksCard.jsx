import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);

	const isConnect = tool === "ConnectQuickBooksTool";
	const isDisconnect = tool === "DisconnectQuickBooksTool";

	const handleExecute = async () => {
		if (isConnect) {
			setIsLoading(true);
			try {
				const response = await api.getQBConnectUrl();
				if (response && response.url) {
					window.location.href = response.url;
				}
			} catch (error) {
				console.error("Failed to get QuickBooks connect URL", error);
			} finally {
				setIsLoading(false);
			}
		} else {
			onExecute(tool, data);
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 dark:text-green-500 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						{isConnect ? "link" : "link_off"}
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-400 tracking-wide uppercase">
						{isConnect ? "Connect QuickBooks" : "Disconnect QuickBooks"}
					</span>
				</div>
				{isExecuted && (
					<span className="material-icons-round text-green-500 text-sm">
						check_circle
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-300">
					{isConnect
						? "Connect your QuickBooks Online account to synchronize invoices, customers, and payments automatically."
						: "Disconnect your QuickBooks Online account. Your data will no longer sync automatically."}
				</p>
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={handleExecute}
					disabled={isExecuted || isLoading}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 shadow-none cursor-default hover:shadow-none"
							: isConnect
								? "bg-[#2ca01c] hover:bg-[#258518] text-white"
								: "bg-red-500 hover:bg-red-600 text-white"
					}`}
				>
					{isLoading ? (
						<span className="material-icons-round animate-spin">refresh</span>
					) : isExecuted ? (
						<span>{isConnect ? "Connected" : "Disconnected"}</span>
					) : (
						<>
							<span>{isConnect ? "Connect to QuickBooks" : "Disconnect QuickBooks"}</span>
							<span className="material-icons-round text-lg">
								{isConnect ? "open_in_new" : "broken_image"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;

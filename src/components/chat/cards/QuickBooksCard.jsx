import React, { useState } from "react";
import { useSettings } from "../../../context/SettingsContext";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
    const { settings } = useSettings();

    const isConnect = tool === "ConnectQuickBooksTool";
    const isDisconnect = tool === "DisconnectQuickBooksTool";
    const isSync = tool === "GetSyncStatusTool";

    const isConnected = settings?.quickbooks_connected;
    const lastSync = settings?.quickbooks_last_sync;

    const formatDate = (dateString) => {
		if (!dateString) return "Never";
		return new Date(dateString).toLocaleString([], {
			dateStyle: "medium",
			timeStyle: "short",
		});
	};

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
             <div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/30 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-green-600 text-xl">
                        account_balance
                    </span>
                    <span className="text-xs font-bold text-green-600 tracking-wide uppercase">
                        QuickBooks
                    </span>
                </div>
            </div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                 <div className="flex items-center gap-3">
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isConnected ? "bg-green-100 dark:bg-green-900/40" : "bg-gray-100 dark:bg-gray-800"}`}>
                        <span className={`material-icons-round ${isConnected ? "text-green-600 dark:text-green-400" : "text-gray-400"}`}>
                            {isConnected ? "sync" : "link_off"}
                        </span>
                     </div>
                     <div>
                        <div className="font-bold text-sm text-gray-900 dark:text-white">
                            QuickBooks Online
                        </div>
                         <p className="text-xs text-gray-500 dark:text-gray-400">
                             {isConnected ? `Connected (Last sync: ${formatDate(lastSync)})` : "Not connected"}
                         </p>
                     </div>
                 </div>

                 {isConnect && isConnected && (
                     <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg text-xs text-yellow-800 dark:text-yellow-200 border border-yellow-100 dark:border-yellow-800">
                         Note: You are already connected. Executing this might re-initiate connection.
                     </div>
                 )}
                 {isDisconnect && !isConnected && (
                     <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg text-xs text-yellow-800 dark:text-yellow-200 border border-yellow-100 dark:border-yellow-800">
                         Note: You are not connected.
                     </div>
                 )}
            </div>

            <div className="p-3 pt-0">
                <button
                    disabled={isExecuted}
                    onClick={() => onExecute(tool, data)}
                    className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                        isExecuted
                            ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-default shadow-none"
                            : isDisconnect
                                ? "bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                                : "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg active:scale-[0.98]"
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Executed</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>
                                {isConnect && "Connect to QuickBooks"}
                                {isDisconnect && "Disconnect QuickBooks"}
                                {isSync && "Check Sync Status"}
                            </span>
                             <span className="material-icons-round text-lg">
                                {isConnect && "login"}
                                {isDisconnect && "logout"}
                                {isSync && "refresh"}
                             </span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default QuickBooksCard;

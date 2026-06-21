import React from "react";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isConnect = tool === "ConnectQuickBooksTool";
    const isDisconnect = tool === "DisconnectQuickBooksTool";
    const isStatus = tool === "GetSyncStatusTool";

    const connectionUrl = data?.url || data?.connection_url;
    const status = data?.status || "Disconnected"; // Connected, Disconnected, Syncing
    const lastSync = data?.last_sync;
    const syncErrors = data?.errors || [];

    const handleExecute = () => {
        if (isConnect && connectionUrl) {
            window.open(connectionUrl, "_blank");
            onExecute(tool, { status: "Initiated" });
        } else {
            onExecute(tool, {});
        }
    };

    const getIcon = () => {
        if (isConnect) return "link";
        if (isDisconnect) return "link_off";
        return "sync_alt";
    };

    const getTitle = () => {
        if (isConnect) return "Connect QuickBooks";
        if (isDisconnect) return "Disconnect QuickBooks";
        return "QuickBooks Sync Status";
    };

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/30 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/50 p-1 rounded-md">
						{getIcon()}
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-500 tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
                {isStatus && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        status === "Connected"
                            ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
                    }`}>
                        {status}
                    </span>
                )}
			</div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                {isConnect && (
                    <div className="text-center py-2">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/QuickBooks_Logo.svg/2560px-QuickBooks_Logo.svg.png"
                            alt="QuickBooks"
                            className="h-8 mx-auto mb-4 object-contain"
                        />
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                            Connect your QuickBooks Online account to automatically sync invoices, customers, and payments.
                        </p>
                    </div>
                )}

                {isDisconnect && (
                    <div className="text-center py-2">
                         <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                            Are you sure you want to disconnect QuickBooks?
                        </p>
                        <p className="text-xs text-red-500 font-semibold">
                            Automatic syncing will stop immediately.
                        </p>
                    </div>
                )}

                {isStatus && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-2">
                            <span className="text-sm text-slate-500">Last Successful Sync</span>
                            <span className="text-sm font-medium text-slate-800 dark:text-white">
                                {lastSync ? new Date(lastSync).toLocaleString() : "Never"}
                            </span>
                        </div>
                        {syncErrors.length > 0 ? (
                            <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-900/30">
                                <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1 flex items-center gap-1">
                                    <span className="material-icons-round text-sm">warning</span> Sync Errors
                                </p>
                                <ul className="list-disc list-inside text-xs text-red-500 space-y-1">
                                    {syncErrors.map((err, i) => (
                                        <li key={i}>{err}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                             <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-100 dark:border-green-900/30 text-center">
                                <p className="text-xs font-bold text-green-600 dark:text-green-400 flex items-center justify-center gap-1">
                                    <span className="material-icons-round text-sm">check_circle</span> All systems operational
                                </p>
                            </div>
                        )}
                    </div>
                )}
			</div>

            {(isConnect || isDisconnect) && (
                <div className="p-3 pt-0">
                    <button
                        disabled={isExecuted}
                        onClick={handleExecute}
                        className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                            isExecuted
                                ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
                                : isDisconnect
                                    ? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg"
                                    : "bg-green-600 hover:bg-green-700 text-white hover:shadow-lg"
                        }`}
                    >
                        {isExecuted ? (
                            <>
                                <span>{isDisconnect ? "Disconnected" : "Connected"}</span>
                                <span className="material-icons-round text-lg">check_circle</span>
                            </>
                        ) : (
                            <>
                                <span>{isDisconnect ? "Confirm Disconnect" : "Connect Now"}</span>
                                <span className="material-icons-round text-lg">{isDisconnect ? "link_off" : "arrow_forward"}</span>
                            </>
                        )}
                    </button>
                </div>
            )}
		</div>
	);
};

export default QuickBooksCard;

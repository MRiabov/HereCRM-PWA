import React from "react";

const UpdateSettingsCard = ({ tool, data, onExecute, isExecuted = false }) => {
    // data is the object of settings to update
    const entries = Object.entries(data || {});

    const formatKey = (key) => {
        return key
            .replace(/_/g, " ")
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase());
    };

    const formatValue = (value) => {
        if (typeof value === "boolean") return value ? "Enabled" : "Disabled";
        return String(value);
    };

    const isWorkflow = tool === "UpdateWorkflowSettingsTool";

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-indigo-50 to-white dark:from-indigo-900/30 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-indigo-600 text-xl">
                        {isWorkflow ? "settings_suggest" : "settings"}
                    </span>
                    <span className="text-xs font-bold text-indigo-600 tracking-wide uppercase">
                        {isWorkflow ? "Update Workflow" : "Update Settings"}
                    </span>
                </div>
            </div>

            <div className={`p-4 space-y-3 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-2">
                    Review Changes
                </p>
                {entries.length === 0 ? (
                     <p className="text-sm text-gray-500 italic">No settings specified.</p>
                ) : (
                    entries.map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {formatKey(key)}
                            </span>
                            <span className={`text-sm font-bold ${typeof value === 'boolean' ? (value ? "text-green-600" : "text-gray-400") : "text-gray-900 dark:text-white"}`}>
                                {formatValue(value)}
                            </span>
                        </div>
                    ))
                )}
            </div>

            <div className="p-3 pt-0">
                <button
                    disabled={isExecuted}
                    onClick={() => onExecute(tool, data)}
                    className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                        isExecuted
                            ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-default shadow-none"
                            : "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg active:scale-[0.98]"
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Settings Updated</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>Confirm Update</span>
                            <span className="material-icons-round text-lg">save</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default UpdateSettingsCard;

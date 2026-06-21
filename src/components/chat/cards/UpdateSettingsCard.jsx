import React from 'react';

const UpdateSettingsCard = ({ tool = 'UpdateSettingsTool', data, onExecute, isExecuted = false }) => {
    // data contains the fields to update

    const formatValue = (value) => {
        if (typeof value === 'object' && value !== null) {
            return JSON.stringify(value, null, 2);
        }
        if (typeof value === 'boolean') {
            return value ? 'Yes' : 'No';
        }
        return String(value);
    };

    const formatKey = (key) => {
        return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						settings
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Update Settings
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					The following settings will be updated:
				</p>
				<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 space-y-2">
                    {data && Object.keys(data).length > 0 ? Object.entries(data).map(([key, value]) => (
                        <div key={key} className="flex flex-col border-b last:border-0 border-slate-200 dark:border-slate-700 pb-2 last:pb-0">
                            <span className="text-xs font-bold text-slate-500 uppercase">{formatKey(key)}</span>
                            <pre className="text-sm font-medium text-slate-800 dark:text-slate-200 break-all whitespace-pre-wrap font-sans">{formatValue(value)}</pre>
                        </div>
                    )) : (
                        <p className="text-sm text-slate-500 italic">No settings to update.</p>
                    )}
				</div>
			</div>
            {!isExecuted ? (
			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>Confirm Update</span>
					<span className="material-icons-round text-lg">check_circle</span>
				</button>
			</div>
            ) : (
                <div className="p-3 pt-0">
                    <div className="w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border border-green-100 dark:border-green-900/30">
                        <span className="material-icons-round text-lg">check_circle</span>
                        <span>Settings Updated</span>
                    </div>
                </div>
            )}
		</div>
    );
};

export default UpdateSettingsCard;

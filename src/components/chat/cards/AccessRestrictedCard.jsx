import React from 'react';

const AccessRestrictedCard = ({ tool = 'AccessRestricted', data, onExecute }) => {
    const {
        role = "Business Owner",
        message = "Only the Business Owner can modify subscription plans. Please contact your administrator."
    } = data || {};

    return (
        <div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-red-100 dark:border-red-900/30 mt-2">
            <div className="p-4 bg-red-50 dark:bg-red-950/20 flex items-center gap-3 border-b border-red-100 dark:border-red-900/30">
                <div className="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center text-white">
                    <span className="material-icons-round text-lg">lock</span>
                </div>
                <h3 className="font-bold text-red-700 dark:text-red-400 text-sm tracking-tight">Access Restricted</h3>
            </div>
            <div className="p-5">
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                    Only the <span className="font-bold text-gray-900 dark:text-white">{role}</span> can perform this action. Please contact your administrator.
                </p>
                <div className="space-y-2">
                    <button 
                        onClick={() => onExecute && onExecute('ContactOwnerTool', { role, message })}
                        className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md"
                    >
                        <span className="material-icons-round text-lg">person</span> Contact Owner
                    </button>
                    <button 
                        onClick={() => onExecute && onExecute('RequestAccessTool', { role, message })}
                        className="w-full bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 py-2.5 rounded-xl text-xs font-semibold active:scale-[0.98] transition-all"
                    >
                        Request Access Permissions
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AccessRestrictedCard;

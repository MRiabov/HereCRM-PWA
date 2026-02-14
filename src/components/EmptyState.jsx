import React from 'react';

const EmptyState = ({
    icon = "info",
    title = "No items found",
    description,
    action
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-in fade-in duration-500">
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
                <span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
                    {icon}
                </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {title}
            </h3>
            {description && (
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[250px] mx-auto mb-6">
                    {description}
                </p>
            )}
            {action && (
                <button
                    onClick={action.onClick}
                    className="bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-6 rounded-xl shadow-md transition-all active:scale-95"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
};

export default EmptyState;

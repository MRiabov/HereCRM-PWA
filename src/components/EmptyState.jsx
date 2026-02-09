import React from 'react';

const EmptyState = ({ title, description, icon, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && (
        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4 text-gray-400 dark:text-gray-500">
          <span className="material-symbols-outlined text-3xl">
            {icon}
          </span>
        </div>
      )}
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
          {description}
        </p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-6 rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {action.icon && (
            <span className="material-symbols-outlined text-sm">
              {action.icon}
            </span>
          )}
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;

import React from 'react';

const EmptyState = ({ title, description, icon, action, className, ...props }) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className || ''}`} {...props}>
      <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
        <span className="material-icons-round text-3xl text-gray-300 dark:text-gray-600">
          {icon || 'info'}
        </span>
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6">
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition-colors shadow-sm active:scale-95 flex items-center gap-2"
        >
          {action.icon && <span className="material-icons-round text-base">{action.icon}</span>}
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;

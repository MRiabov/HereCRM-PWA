import React from 'react';

const ErrorState = ({ 
  title = 'Something went wrong', 
  message = 'Check your connection and try again.', 
  onRetry,
  icon = 'error_outline'
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-in zoom-in-95 duration-300">
      <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6 shadow-sm">
        <span className="material-icons-round text-4xl text-red-500">{icon}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-[280px] mx-auto mb-8 leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 btn-smooth"
        >
          <span className="material-icons-round text-[20px]">refresh</span>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;

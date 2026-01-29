import React from 'react';

const ActionModal = ({ isOpen, onClose, title, message, type = 'info' }) => {
    if (!isOpen) return null;

    const isError = type === 'error';
    const isSuccess = type === 'success';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl max-w-sm w-full overflow-hidden transform transition-all animate-in zoom-in-95 duration-200">
                <div className={`p-4 flex items-center gap-3 ${
                    isError ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' :
                    isSuccess ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' :
                    'bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white'
                }`}>
                    <span className="material-symbols-outlined">
                        {isError ? 'error' : isSuccess ? 'check_circle' : 'info'}
                    </span>
                    <h3 className="font-bold text-lg">{title}</h3>
                    <button onClick={onClose} className="ml-auto p-1 hover:bg-black/5 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                </div>
                
                <div className="p-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {message}
                    </p>
                </div>

                <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ActionModal;

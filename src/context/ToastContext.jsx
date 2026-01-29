import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

const ToastBanner = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    if (type === 'error') {
        return (
            <div className="fixed top-0 left-0 right-0 z-[200] animate-in slide-in-from-top duration-300 md:max-w-md md:mx-auto">
                <div className="bg-red-50 dark:bg-red-900/20 border-b border-red-100 dark:border-red-800/30 px-6 py-3 flex items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-error-red text-xl">error</span>
                        <p className="text-sm font-medium text-error-red">{message}</p>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-1 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-full transition-colors text-error-red"
                    >
                        <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed top-0 left-0 right-0 z-[200] animate-in slide-in-from-top duration-300 md:max-w-md md:mx-auto">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border-b border-emerald-100 dark:border-emerald-800/30 px-6 py-3 flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-success-green text-xl">check_circle</span>
                    <p className="text-sm font-medium text-success-green">{message}</p>
                </div>
                <button 
                    onClick={onClose}
                    className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 rounded-full transition-colors text-success-green"
                >
                    <span className="material-symbols-outlined text-lg">close</span>
                </button>
            </div>
        </div>
    );
};

export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState(null);

    const showToast = useCallback((message, type = 'error') => {
        setToast({ message, type });
    }, []);

    const hideToast = useCallback(() => {
        setToast(null);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast, hideToast }}>
            {children}
            {toast && (
                <ToastBanner 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={hideToast} 
                />
            )}
        </ToastContext.Provider>
    );
};

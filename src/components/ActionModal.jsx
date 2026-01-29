import React from 'react';

/**
 * A reusable modal for actions, errors, successes, and confirmations.
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is visible
 * @param {string} props.title - Modal title
 * @param {string} props.message - Descriptive text
 * @param {string} props.type - 'success' | 'error' | 'confirm' | 'info'
 * @param {Function} props.onClose - Called when closed or "Cancel" clicked
 * @param {Function} props.onConfirm - Called when primary action clicked
 * @param {string} props.confirmText - Label for primary button
 * @param {string} props.cancelText - Label for secondary button
 */
const ActionModal = ({ 
    isOpen, 
    onClose, 
    onConfirm, 
    title, 
    message, 
    type = 'info',
    confirmText = 'OK',
    cancelText = 'Cancel'
}) => {
    if (!isOpen) return null;

    const getConfig = () => {
        switch (type) {
            case 'success':
                return {
                    icon: 'check_circle',
                    iconClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20',
                    buttonClass: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500'
                };
            case 'error':
                return {
                    icon: 'error',
                    iconClass: 'text-rose-500 bg-rose-50 dark:bg-rose-900/20',
                    buttonClass: 'bg-rose-600 hover:bg-rose-700 focus:ring-rose-500'
                };
            case 'confirm':
                return {
                    icon: 'help',
                    iconClass: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20',
                    buttonClass: 'bg-primary hover:bg-primary-dark focus:ring-primary'
                };
            default:
                return {
                    icon: 'info',
                    iconClass: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
                    buttonClass: 'bg-primary hover:bg-primary-dark focus:ring-primary'
                };
        }
    };

    const config = getConfig();

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" 
                onClick={onClose}
            />
            
            {/* Modal Container */}
            <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl shadow-2xl relative flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                
                <div className="p-8 flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${config.iconClass}`}>
                        <span className="material-icons-round text-4xl">{config.icon}</span>
                    </div>

                    {/* Text */}
                    <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-3">
                        {title}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed px-2">
                        {message}
                    </p>
                </div>

                {/* Actions */}
                <div className="p-6 bg-slate-50/50 dark:bg-slate-800/50 flex gap-3 border-t border-slate-100 dark:border-slate-800">
                    {type === 'confirm' && (
                        <button 
                            onClick={onClose}
                            className="flex-1 py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        >
                            {cancelText}
                        </button>
                    )}
                    <button 
                        onClick={onConfirm || onClose}
                        className={`flex-1 py-3.5 px-4 rounded-2xl text-white font-bold shadow-lg shadow-black/10 focus:outline-none focus:ring-4 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all active:scale-[0.98] ${config.buttonClass}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ActionModal;

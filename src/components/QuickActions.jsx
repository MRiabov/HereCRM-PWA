import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { useSettings } from '../context/SettingsContext';

const QuickActions = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { settings } = useSettings();
    const { user } = useUser();

    const isChatScreen = location.pathname.startsWith('/chat');

    useEffect(() => {
        const handleToggle = () => {
            console.log('[QuickActions] Toggle event received');
            setIsOpen(prev => !prev);
        };
        window.addEventListener('toggle-quick-actions', handleToggle);
        return () => window.removeEventListener('toggle-quick-actions', handleToggle);
    }, []);

    useEffect(() => {
        const handleEscape = (e) => {
            if (isOpen && e.key === 'Escape') {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isAtLeastManager = userRole === 'OWNER' || userRole === 'MANAGER';

    const allActions = [
        { label: 'Invoice', icon: 'receipt_long', color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20', path: '/invoices/new', settingKey: 'workflow_invoicing', restricted: true },
        { label: 'Quote', icon: 'description', color: 'text-orange-500', bgColor: 'bg-orange-50 dark:bg-orange-900/20', path: '/quotes/new', settingKey: 'workflow_quoting', restricted: true },
        { label: 'Job', icon: 'construction', color: 'text-emerald-500', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', path: '/jobs/new' },
        { label: 'Client', icon: 'person_add', color: 'text-slate-500', bgColor: 'bg-slate-50 dark:bg-slate-900/20', path: '/customers/new' },
        { label: 'Expense', icon: 'receipt', color: 'text-purple-500', bgColor: 'bg-purple-50 dark:bg-purple-900/20', path: '/expenses/new' },
    ];

    const actions = allActions.filter(action => {
        if (action.restricted && !isAtLeastManager) {
            return false;
        }
        if (action.settingKey && settings) {
            return settings[action.settingKey] !== 'never';
        }
        return true;
    });

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleAction = (path) => {
        console.log('[DEBUG] QuickAction clicked, navigating to:', path);
        setIsOpen(false);
        navigate(path);
    };

    return (
        <div className={`absolute z-[60] flex flex-col items-end pointer-events-none ${isChatScreen ? 'bottom-20 right-4' : 'bottom-4 right-2'}`}>
            {/* Backdrop with blur */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] z-[-1] transition-opacity duration-300 pointer-events-auto" 
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Actions Menu */}
            <div
                id="quick-actions-menu"
                role="menu"
                aria-orientation="vertical"
                className={`flex flex-col-reverse items-end gap-4 mb-5 transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 translate-y-8 scale-75 pointer-events-none'}`}
            >
                {actions.map((action, index) => (
                    <button
                        key={action.label}
                        role="menuitem"
                        onClick={() => handleAction(action.path)}
                        className="flex flex-row-reverse items-center gap-4 group"
                        style={{ 
                            transitionDelay: isOpen ? `${index * 40}ms` : '0ms',
                        }}
                    >
                        <div className={`w-12 h-12 rounded-full ${action.bgColor} ${action.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-active:scale-90 transition-all duration-200 border border-white/20`}>
                            <span className="material-icons-round text-2xl">{action.icon}</span>
                        </div>
                        <span className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-card border border-border-light dark:border-border-dark text-sm font-bold text-text-light dark:text-text-dark transform group-hover:-translate-x-1 transition-transform">
                            {action.label}
                        </span>
                    </button>
                ))}
            </div>

            {/* Main Toggle Button - Hidden on Chat Screen as it's in the footer */}
            {!isChatScreen && (
                <button
                    onClick={toggleMenu}
                    aria-expanded={isOpen}
                    aria-controls="quick-actions-menu"
                    aria-label={isOpen ? "Close actions menu" : "Open actions menu"}
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 cubic-bezier(0.34,1.56,0.64,1) active:scale-90 pointer-events-auto ${
                        isOpen 
                            ? 'bg-slate-800 dark:bg-slate-700 text-white rotate-[135deg] shadow-slate-900/30' 
                            : 'bg-primary text-white shadow-primary/40 hover:shadow-primary/60 hover:scale-105'
                    }`}
                >
                    <span className="material-icons-round text-3xl font-bold">add</span>
                </button>
            )}
        </div>
    );
};

export default QuickActions;

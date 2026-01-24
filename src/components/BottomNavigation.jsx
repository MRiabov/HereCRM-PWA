import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavLink from './NavLink';

const BottomNavigation = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    // Don't show bottom nav on Chat screen
    if (currentPath === '/chat') return null;

    return (
        <nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark h-16 sm:h-20 pb-safe z-50">
            <div className="flex justify-between items-center h-full max-w-md mx-auto px-2">
                <NavLink to="/" icon="insights" label="Insights" active={currentPath === '/'} />
                <NavLink to="/schedule" icon="calendar_today" label="Schedule" active={currentPath === '/schedule'} />
                <div className="relative -top-6">
                    <Link to="/chat" className="w-14 h-14 bg-primary hover:bg-primary-dark rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white transition-transform active:scale-95 ring-4 ring-background-light dark:ring-background-dark">
                        <span className="material-icons-round text-2xl">chat_bubble</span>
                    </Link>
                </div>
                <NavLink to="/pipeline" icon="filter_alt" label="Pipeline" active={currentPath === '/pipeline'} />
                <NavLink to="/clients" icon="people" label="Clients" active={currentPath === '/clients'} />
                <NavLink to="/catalog" icon="settings" label="Catalog" active={currentPath === '/catalog'} />
                <NavLink to="/dispatch" icon="dashboard" label="Dispatch" active={currentPath === '/dispatch'} />
                <NavLink to="/invoices" icon="receipt_long" label="Invoices" active={currentPath === '/invoices'} />
                <NavLink to="/quotes" icon="request_quote" label="Quotes" active={currentPath === '/quotes'} />
                <NavLink to="/settings/triggers" icon="settings" label="Triggers" active={currentPath === '/settings/triggers'} />
            </div>
        </nav>
    );
};

export default BottomNavigation;

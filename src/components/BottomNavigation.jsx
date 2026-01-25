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
                <NavLink to="/schedule" icon="calendar_today" label="Schedule" active={currentPath === '/schedule'} />
                <NavLink to="/pipeline" icon="filter_alt" label="Pipeline" active={currentPath === '/pipeline'} />
                <div className="relative -top-6">
                    <Link to="/chat" className="w-14 h-14 bg-primary hover:bg-primary-dark rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white transition-transform active:scale-95 ring-4 ring-background-light dark:ring-background-dark">
                        <span className="material-icons-round text-2xl">chat_bubble</span>
                    </Link>
                </div>
                {/* 
                  Toggle this flag to 'true' to simulate the "Client Management Addon" being active.
                  In a real app, this would be derived from the user's profile/subscription state.
                */}
                {(() => {
                    const HAS_CLIENT_MANAGEMENT = false; // Mock feature flag
                    return HAS_CLIENT_MANAGEMENT ? (
                        <NavLink to="/dispatch" icon="group" label="Dispatch" active={currentPath === '/dispatch'} />
                    ) : (
                        <NavLink to="/dispatch/map" icon="map" label="Map" active={currentPath === '/dispatch/map'} />
                    );
                })()}
                <NavLink to="/search" icon="search" label="Search" active={currentPath === '/search'} />
            </div>
        </nav>
    );
};

export default BottomNavigation;

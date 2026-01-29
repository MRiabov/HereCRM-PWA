import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { useSettings } from '../context/SettingsContext';
import NavLink from './NavLink';

const BottomNavigation = () => {
    const location = useLocation();
    const { user } = useUser();
    const { isSingleUserBusiness } = useSettings();
    const currentPath = location.pathname;

    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    const isChatScreen = currentPath.startsWith('/chat');

    return (
        <nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark h-16 sm:h-20 pb-safe z-50">
            <div className="flex justify-between items-center h-full max-w-md mx-auto px-2">
                {/* 1. Schedule - Visible to all */}
                <NavLink to="/schedule" icon="calendar_today" label="Schedule" active={currentPath === '/schedule'} />
                
                {/* 2. Pipeline - Visible only to Manager/Owner */}
                {isAtLeastManager && <NavLink to="/pipeline" icon="filter_alt" label="Pipeline" active={currentPath === '/pipeline'} />}
                
                {/* 3. Chat - Center Action - Visible to all except on Chat screen */}
                {!isChatScreen ? (
                    <div className="relative -top-6">
                        <Link to="/chat" className="w-14 h-14 bg-primary hover:bg-primary-dark rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white transition-transform active:scale-95 ring-4 ring-background-light dark:ring-background-dark" aria-label="Chat">
                            <span className="material-icons-round text-2xl">chat_bubble</span>
                        </Link>
                    </div>
                ) : (
                    <div className="w-14"></div> // Spacer to keep layout
                )}
                
                {/* 4. Dispatch / Map - Visible to all, but label/path changes for Managers/Owners of multi-user businesses */}
                {isAtLeastManager && !isSingleUserBusiness ? (
                    <NavLink to="/dispatch" icon="group" label="Dispatch" active={currentPath === '/dispatch'} />
                ) : (
                    <NavLink to="/dispatch/map" icon="map" label="Map" active={currentPath === '/dispatch/map'} />
                )}
                
                {/* 5. Search - Visible only to Manager/Owner */}
                {isAtLeastManager && <NavLink to="/search" icon="search" label="Search" active={currentPath === '/search'} />}
            </div>
        </nav>
    );
};

export default BottomNavigation;
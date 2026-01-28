import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileButton from './ProfileButton';
import BackendHealthAlert from './BackendHealthAlert';

const Header = ({ 
    title, 
    subtitle, 
    icon, 
    avatar,
    backButton = false, 
    rightAction, 
    showProfile = true,
    className = "",
    transparent = false
}) => {
    const navigate = useNavigate();

    return (
        <header className={`px-6 pb-4 pt-12 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 transition-all duration-300 ${className} ${transparent ? 'bg-transparent border-transparent' : ''}`}>
            <div className="flex items-center gap-3">
                {backButton && (
                    <button 
                        onClick={() => navigate(-1)} 
                        aria-label="Go back"
                        className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                    >
                        <span className="material-icons-round text-2xl">arrow_back</span>
                    </button>
                )}
                
                {avatar && (
                    <div className="mr-1">{avatar}</div>
                )}
                
                {!avatar && icon && (
                    typeof icon === 'string' ? (
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-glow">
                            <span className="material-icons-round">{icon}</span>
                        </div>
                    ) : (
                        icon
                    )
                )}

                <div>
                    <h1 className={`${backButton ? "text-lg" : "text-xl"} font-bold text-gray-900 dark:text-white leading-tight`}>
                        {title}
                    </h1>
                    {subtitle && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium text-nowrap">
                            {subtitle}
                        </div>
                    )}
                </div>
                <BackendHealthAlert />
            </div>

            <div className="flex items-center gap-2">
                {rightAction}
                {showProfile && <ProfileButton />}
            </div>
        </header>
    );
};

export default Header;

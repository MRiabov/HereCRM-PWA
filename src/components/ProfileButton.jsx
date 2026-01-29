import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileButton = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleNavigate = (path) => {
        setIsOpen(false);
        navigate(path);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button 
                onClick={toggleDropdown}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300 active:scale-95 flex items-center justify-center overflow-hidden border-2 border-transparent hover:border-primary/20"
                title="Profile & Settings"
                aria-label="Profile menu"
                aria-haspopup="true"
                aria-expanded={isOpen}
            >
                <span className="material-icons-round text-3xl text-primary">account_circle</span>
            </button>

            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50 animate-dropdown origin-top-right"
                    role="menu"
                >
                    <div className="py-1">
                        <button 
                            onClick={() => handleNavigate('/settings')}
                            className="w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            role="menuitem"
                        >
                            <span className="material-icons-round text-lg text-gray-400">settings</span>
                            Settings
                        </button>
                        
                        <button 
                            onClick={() => handleNavigate('/ledger')}
                            className="w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            role="menuitem"
                        >
                            <span className="material-icons-round text-lg text-gray-400">account_balance</span>
                            Accounting
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfileButton;

import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileButton = () => {
    const navigate = useNavigate();

    return (
        <button 
            onClick={() => navigate('/settings')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300 active:scale-95"
            title="Profile & Settings"
        >
            <span className="material-icons-round text-2xl">account_circle</span>
        </button>
    );
};

export default ProfileButton;

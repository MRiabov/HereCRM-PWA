import React, { useState, useEffect } from 'react';

const BackendHealthAlert = () => {
    const [isHealthy, setIsHealthy] = useState(true);

    useEffect(() => {
        const checkHealth = async () => {
            try {
                const response = await fetch('/health', { 
                    method: 'GET',
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    setIsHealthy(true);
                } else {
                    setIsHealthy(false);
                }
            } catch (error) {
                setIsHealthy(false);
            }
        };

        // Check immediately
        checkHealth();

        // Check every 30 seconds
        const interval = setInterval(checkHealth, 30000);

        return () => clearInterval(interval);
    }, []);

    if (isHealthy) return null;

    return (
        <div className="flex items-center gap-2 px-3 py-1 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-full animate-pulse transition-all duration-500">
            <span className="flex h-2 w-2 rounded-full bg-red-500 ring-2 ring-red-200 dark:ring-red-900/50"></span>
            <span className="text-[10px] font-bold text-red-600 dark:text-red-400 tracking-wider">
                BACKEND OFFLINE
            </span>
        </div>
    );
};

export default BackendHealthAlert;

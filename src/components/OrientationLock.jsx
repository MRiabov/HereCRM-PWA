import React, { useState, useEffect } from 'react';

const OrientationLock = () => {
    const [isLandscape, setIsLandscape] = useState(false);

    useEffect(() => {
        const checkOrientation = () => {
            // Check if it's landscape AND a mobile device (based on width)
            // Using 1024 as a safe threshold for tablets as well, but usually 768 is phone
            const portrait = window.innerHeight > window.innerWidth;
            const isMobile = window.matchMedia("(max-width: 1024px)").matches;
            
            setIsLandscape(!portrait && isMobile);
        };

        // Initial check
        checkOrientation();

        // Listen for resize/orientation change
        window.addEventListener('resize', checkOrientation);
        window.addEventListener('orientationchange', checkOrientation);

        // Try to lock orientation if API is available (only works in some browsers/PWA mode)
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('portrait').catch(() => {
                // Silently fail if not supported or requires full screen
            });
        }

        return () => {
            window.removeEventListener('resize', checkOrientation);
            window.removeEventListener('orientationchange', checkOrientation);
        };
    }, []);

    if (!isLandscape) return null;

    return (
        <div className="fixed inset-0 z-[9999] bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-8 text-center animate-fade-in">
            <div className="w-24 h-24 mb-6 relative">
                <span className="material-symbols-outlined text-7xl text-primary animate-bounce">
                    screen_rotation
                </span>
                <div className="absolute -bottom-2 -right-2 bg-red-500 rounded-full p-1 border-4 border-white dark:border-background-dark">
                    <span className="material-symbols-outlined text-white text-sm font-bold">
                        close
                    </span>
                </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Portrait Mode Only
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xs">
                Please rotate your device back to portrait mode to continue using HereCRM.
            </p>
            
            {/* Subtle background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
        </div>
    );
};

export default OrientationLock;

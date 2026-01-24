import React from 'react';

const ThemeToggle = () => {
     const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };
    return (
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 absolute top-3 right-16 z-[60]">
            <span className="material-icons-round text-xl">dark_mode</span>
        </button>
    )
}

export default ThemeToggle;

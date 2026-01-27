import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UndoCard = ({ data, onExecute }) => {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(true);
    const {
        jobId = "123",
        jobInfo = "Window Cleaning - Bob",
        action = "restored"
    } = data || {};

    if (!isVisible) return null;

    return (
        <div className="bg-green-500/10 dark:bg-green-500/20 border border-green-500/30 rounded-2xl p-4 shadow-sm relative overflow-hidden mt-2">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent"></div>
            <div className="relative flex gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-xl">history</span>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-green-600 dark:text-green-400 text-sm italic">Action Reverted</h3>
                        <div className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tight bg-green-500 text-white">Restored</div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                        Job <span className="font-bold">#{jobId}</span> ({jobInfo}) has been {action} to your schedule.
                    </p>
                    <div className="mt-3 pt-3 border-t border-green-500/20 flex gap-2">
                        <button 
                            onClick={() => navigate('/schedule')}
                            className="text-[11px] font-bold text-green-600 dark:text-green-400 flex items-center gap-1 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-green-500/20 active:scale-95 transition-transform"
                        >
                            <span className="material-symbols-outlined text-sm">calendar_month</span> View Schedule
                        </button>
                        <button 
                            onClick={() => setIsVisible(false)}
                            className="text-[11px] font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1 px-3 py-1.5 active:scale-95 transition-transform"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UndoCard;

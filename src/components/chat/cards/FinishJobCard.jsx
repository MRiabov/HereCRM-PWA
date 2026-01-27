import React from 'react';
import { useNavigate } from 'react-router-dom';

const FinishJobCard = ({ data }) => {
    const navigate = useNavigate();
    const {
        completedJobId = "101",
        nextJobId,
        nextJobTitle = "AC Repair: Mrs. Gable",
        nextJobTime = "2:00 PM",
        nextJobAddress = "124 Maplewood Drive, Springfield",
        customerPhone = ""
    } = data || {};

    const handleNavigation = () => {
        if (nextJobAddress) {
            window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nextJobAddress)}`, '_blank');
        }
    };

    const handleCall = () => {
        if (customerPhone) {
            window.location.href = `tel:${customerPhone}`;
        }
    };

    const handleViewDetails = () => {
        if (nextJobId) {
            navigate(`/jobs/${nextJobId}/edit`);
        } else {
            navigate('/schedule');
        }
    };

    return (
        <div className="w-full flex flex-col gap-4 mt-2">
            <div className="bg-white dark:bg-surface-dark px-4 py-2.5 rounded-2xl rounded-bl-none max-w-full border border-gray-200 dark:border-gray-800 shadow-soft">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <p className="text-sm font-medium">Job #{completedJobId} marked as complete. Excellent work!</p>
                </div>
            </div>

            <div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="bg-primary/5 dark:bg-primary/10 p-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Next Assignment</span>
                            <h3 className="text-base font-bold text-gray-900 dark:text-white mt-1">{nextJobTitle}</h3>
                        </div>
                        <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm text-center">
                            <p className="text-[10px] font-bold text-gray-500 uppercase text-[9px]">Time</p>
                            <p className="text-xs font-bold text-primary">{nextJobTime}</p>
                        </div>
                    </div>
                </div>
                <div className="p-4 space-y-4">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-gray-400">location_on</span>
                        <div className="flex-1">
                            <p className="text-[10px] font-medium text-gray-500 dark:text-gray-400 uppercase">Location</p>
                            <p className="text-sm font-semibold dark:text-gray-200">{nextJobAddress}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            onClick={handleNavigation}
                            className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl text-sm font-bold active:scale-95 transition-transform shadow-md"
                        >
                            <span className="material-symbols-outlined text-lg">near_me</span> Navigation
                        </button>
                        <button 
                            onClick={handleCall}
                            className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl text-sm font-bold active:scale-95 transition-transform shadow-md"
                        >
                            <span className="material-symbols-outlined text-lg">call</span> Call
                        </button>
                    </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-3 px-4 flex justify-between items-center border-t border-gray-100 dark:border-gray-700">
                    <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-300"></div>
                        <div className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-blue-400"></div>
                    </div>
                    <button 
                        onClick={handleViewDetails}
                        className="text-xs font-bold text-primary flex items-center gap-1"
                    >
                        View Details <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FinishJobCard;

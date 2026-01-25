import React from 'react';

const ETASharingCard = ({ data }) => {
    const {
        technicianName = "Dave Miller",
        jobId = "204",
        etaMinutes = 14,
        arrivalAt = "3:12 PM",
        status = "EN ROUTE"
    } = data || {};

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
            <div className="bg-primary/5 dark:bg-primary/10 p-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Active Trip</span>
                    <span className="text-[10px] font-bold text-white bg-green-500 px-2 py-0.5 rounded-full uppercase">{status}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-tight">Technician: {technicianName}</h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Heading to Job #{jobId}</p>
            </div>
            <div className="p-4">
                <div className="flex items-end justify-between mb-4">
                    <div>
                        <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase">Estimated Arrival</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black text-gray-900 dark:text-white">{etaMinutes}</span>
                            <span className="text-sm font-bold text-gray-900 dark:text-white">mins</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
                    </div>
                </div>
                <div className="mb-4">
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full relative overflow-hidden">
                        <div className="absolute left-0 top-0 h-full w-[65%] bg-primary rounded-full"></div>
                    </div>
                    <div className="flex justify-between mt-1 text-[9px] text-gray-400">
                        <span>Departed</span>
                        <span className="font-bold">Arriving at {arrivalAt}</span>
                    </div>
                </div>
                <button className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md">
                    <span className="material-symbols-outlined text-lg">share</span> Share ETA with Customer
                </button>
            </div>
        </div>
    );
};

export default ETASharingCard;

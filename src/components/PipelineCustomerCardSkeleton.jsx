import React from 'react';
import Skeleton from './Skeleton';

const PipelineCustomerCardSkeleton = () => {
    return (
        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4">
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3 w-full">
                    <Skeleton variant="circular" className="w-10 h-10 shrink-0" />
                    <div className="flex-1">
                        <Skeleton className="w-1/2 h-5 mb-1" />
                        <Skeleton className="w-1/3 h-3" />
                    </div>
                </div>
                <Skeleton className="w-24 h-6 rounded-md" />
            </div>
            <div className="flex gap-2">
                <Skeleton className="h-9 flex-1 rounded-xl" />
                <Skeleton className="h-9 flex-[1.5] rounded-xl" />
            </div>
        </div>
    );
};

export default PipelineCustomerCardSkeleton;

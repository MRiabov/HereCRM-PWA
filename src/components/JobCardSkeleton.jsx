import React from 'react';
import Skeleton from './Skeleton';

const JobCardSkeleton = () => {
    return (
        <div className="relative z-10 mb-6 flex gap-4">
            <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                <Skeleton className="w-10 h-4 mb-1" />
                <Skeleton className="w-6 h-3" />
            </div>

            <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
                 <Skeleton className="w-3/4 h-6 mb-2" />
                 <div className="flex items-center gap-2 mb-2">
                     <Skeleton variant="circular" className="w-4 h-4" />
                     <Skeleton className="w-1/2 h-4" />
                 </div>
                 <div className="flex items-center gap-2 mb-4">
                     <Skeleton variant="circular" className="w-4 h-4" />
                     <Skeleton className="w-2/3 h-4" />
                 </div>
                 <div className="flex gap-2">
                     <Skeleton className="h-10 w-full rounded-xl" />
                     <Skeleton className="h-10 w-12 rounded-xl" />
                 </div>
            </div>
        </div>
    );
};

export default JobCardSkeleton;

import React from 'react';
import Skeleton from './Skeleton';

const JobCardSkeleton = () => {
  return (
    <div className="relative z-10 mb-6 flex gap-4 animate-in fade-in duration-500">
      {/* Time Column */}
      <div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
        <Skeleton variant="text" className="w-10 h-4" />
        <Skeleton variant="text" className="w-6 h-3 opacity-60" />
      </div>

      {/* Card Body */}
      <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
        <Skeleton variant="text" className="w-3/4 h-6 mb-3" />

        <div className="flex items-center gap-2 mb-2">
          <Skeleton variant="circular" className="w-5 h-5" />
          <Skeleton variant="text" className="w-1/2 h-4" />
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Skeleton variant="circular" className="w-5 h-5" />
          <Skeleton variant="text" className="w-2/3 h-4" />
        </div>

        <div className="flex gap-2 mt-4">
          <Skeleton variant="rounded" className="flex-1 h-10" />
          <Skeleton variant="rounded" className="w-12 h-10" />
        </div>
      </div>
    </div>
  );
};

export default JobCardSkeleton;

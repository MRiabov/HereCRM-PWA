import React from 'react';
import Skeleton from './Skeleton';

const JobCardSkeleton = () => {
  return (
    <div className="flex gap-4 mb-6">
      {/* Time Column */}
      <div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-2">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-3 w-8" />
      </div>

      {/* Card Body */}
      <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
        <Skeleton className="h-6 w-3/4 mb-3" variant="text" />

        <div className="flex items-center gap-2 mb-3">
          <Skeleton className="h-4 w-4" variant="circular" />
          <Skeleton className="h-4 w-1/2" variant="text" />
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Skeleton className="h-4 w-4" variant="circular" />
          <Skeleton className="h-4 w-2/3" variant="text" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1 rounded-xl" variant="rectangular" />
          <Skeleton className="h-10 w-12 rounded-xl" variant="rectangular" />
        </div>
      </div>
    </div>
  );
};

export default JobCardSkeleton;

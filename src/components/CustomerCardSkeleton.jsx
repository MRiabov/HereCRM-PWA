import React from 'react';
import Skeleton from './Skeleton';

const CustomerCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3 w-full">
          <Skeleton className="w-10 h-10 shrink-0" variant="circular" />
          <div className="w-full">
            <Skeleton className="h-5 w-1/2 mb-2" variant="text" />
            <Skeleton className="h-3 w-1/3" variant="text" />
          </div>
        </div>
        <Skeleton className="h-6 w-24 rounded-full" variant="rectangular" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-10 flex-1 rounded-xl" variant="rectangular" />
        <Skeleton className="h-10 flex-[1.5] rounded-xl" variant="rectangular" />
      </div>
    </div>
  );
};

export default CustomerCardSkeleton;

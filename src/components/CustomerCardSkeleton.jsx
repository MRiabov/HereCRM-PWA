import React from 'react';
import Skeleton from './Skeleton';

const CustomerCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark w-full">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3 w-full">
          <Skeleton variant="circular" className="w-10 h-10 shrink-0" />
          <div className="flex-1">
            <Skeleton variant="text" className="w-32 h-5 mb-1" />
            <Skeleton variant="text" className="w-24 h-3" />
          </div>
        </div>
        <Skeleton className="w-24 h-6 rounded bg-blue-100 dark:bg-blue-900/30" />
      </div>
      <div className="flex gap-2 mt-4">
        <Skeleton className="flex-1 h-10 rounded-xl" />
        <Skeleton className="flex-[1.5] h-10 rounded-xl" />
      </div>
    </div>
  );
};

export default CustomerCardSkeleton;

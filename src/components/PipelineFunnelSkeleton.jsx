import React from 'react';
import Skeleton from './Skeleton';

const PipelineFunnelSkeleton = () => {
  return (
    <div className="flex flex-col items-center gap-1 w-full">
      <Skeleton className="h-14 w-full max-w-md rounded-none bg-blue-100 dark:bg-blue-900/20" />
      <Skeleton className="h-14 w-[90%] max-w-[calc(28rem*0.9)] rounded-none bg-blue-100 dark:bg-blue-900/20" />
      <Skeleton className="h-14 w-[80%] max-w-[calc(28rem*0.8)] rounded-none bg-blue-100 dark:bg-blue-900/20" />
      <Skeleton className="h-14 w-[70%] max-w-[calc(28rem*0.7)] rounded-none bg-blue-100 dark:bg-blue-900/20" />
      <Skeleton className="h-14 w-[60%] max-w-[calc(28rem*0.6)] rounded-none bg-blue-100 dark:bg-blue-900/20" />
      <Skeleton className="h-20 w-[60%] max-w-[calc(28rem*0.6)] rounded-b-xl mt-1 bg-gray-100 dark:bg-gray-800/20" />
    </div>
  );
};

export default PipelineFunnelSkeleton;

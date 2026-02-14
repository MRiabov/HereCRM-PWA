import React from 'react';

const Skeleton = ({ className = "", variant = "text", ...props }) => {
  const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700";
  const variants = {
    text: "h-4 w-full rounded",
    circular: "rounded-full",
    rectangular: "rounded-md",
    rounded: "rounded-xl",
  };

  return (
    <div
      role="status"
      aria-label="Loading..."
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    />
  );
};

export default Skeleton;

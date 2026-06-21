import React from 'react';

const Skeleton = ({ className = "", variant = "text", ...props }) => {
  const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700/50";

  let variantClasses = "";
  if (variant === "circular") {
    variantClasses = "rounded-full";
  } else if (variant === "rectangular") {
    variantClasses = "rounded-md";
  } else if (variant === "rounded") {
    variantClasses = "rounded-xl";
  } else {
    // text
    variantClasses = "rounded h-4 w-full";
  }

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    />
  );
};

export default Skeleton;

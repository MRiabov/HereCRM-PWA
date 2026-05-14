import React from 'react';

const Skeleton = ({ variant = 'text', width, height, className = '' }) => {
  const baseClasses = 'bg-gray-200 dark:bg-gray-700 animate-pulse';

  let variantClasses = '';
  switch (variant) {
    case 'circular':
      variantClasses = 'rounded-full';
      break;
    case 'rectangular':
      variantClasses = 'rounded-none';
      break;
    case 'rounded':
      variantClasses = 'rounded-2xl'; // Matches card border radius
      break;
    case 'text':
    default:
      variantClasses = 'rounded h-4 w-full';
      break;
  }

  const styles = {};
  if (width) styles.width = width;
  if (height) styles.height = height;

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={styles}
      role="status"
      aria-label="Loading..."
    />
  );
};

export default Skeleton;

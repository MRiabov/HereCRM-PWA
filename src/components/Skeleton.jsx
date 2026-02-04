import React from "react";

const Skeleton = ({ variant = "text", width, height, className = "" }) => {
	const baseClasses = "bg-gray-200 dark:bg-gray-700 animate-pulse";

	const variants = {
		text: "rounded h-4 w-full",
		circular: "rounded-full",
		rectangular: "rounded-md",
	};

	const variantClasses = variants[variant] || variants.text;

	return (
		<div
			className={`${baseClasses} ${variantClasses} ${className}`}
			style={{ width, height }}
		/>
	);
};

export default Skeleton;

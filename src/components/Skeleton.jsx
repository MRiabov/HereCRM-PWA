import React from "react";

const Skeleton = ({ variant = "text", className = "", ...props }) => {
	const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700";

	const variantClasses = {
		text: "h-4 w-full rounded",
		circular: "rounded-full",
		rectangular: "rounded-xl",
	};

	return (
		<div
			className={`${baseClasses} ${variantClasses[variant] || ""} ${className}`}
			{...props}
		/>
	);
};

export default Skeleton;

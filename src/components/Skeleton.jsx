import React from "react";

const Skeleton = ({ variant = "text", width, height, className = "" }) => {
	const baseClasses = "bg-gray-200 dark:bg-gray-700 animate-pulse";

	const variants = {
		text: "rounded mt-1 mb-1 h-4 w-full",
		circular: "rounded-full",
		rectangular: "rounded-none",
		rounded: "rounded-md",
	};

	const style = {
		width: width,
		height: height,
	};

	return (
		<div
			className={`${baseClasses} ${variants[variant] || variants.text} ${className}`}
			style={style}
		/>
	);
};

export default Skeleton;

import React from "react";

const Skeleton = ({ variant = "text", width, height, className = "" }) => {
	const baseClass = "bg-gray-200 dark:bg-gray-700 animate-pulse";

	let variantClass = "";
	switch (variant) {
		case "circular":
			variantClass = "rounded-full";
			break;
		case "rectangular":
			variantClass = "rounded-md";
			break;
		case "text":
		default:
			variantClass = "rounded h-4 w-full";
			break;
	}

	const style = {};
	if (width) style.width = width;
	if (height) style.height = height;

	return (
		<div
			className={`${baseClass} ${variantClass} ${className}`}
			style={style}
			data-testid="skeleton"
		/>
	);
};

export default Skeleton;

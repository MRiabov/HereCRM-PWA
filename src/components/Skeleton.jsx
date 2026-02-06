import React from "react";

const Skeleton = ({ variant = "text", width, height, className = "" }) => {
	const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700";

	let variantClasses = "";
	if (variant === "circular") {
		variantClasses = "rounded-full";
	} else if (variant === "rectangular") {
		variantClasses = "rounded-xl";
	} else {
		// text
		variantClasses = "rounded mb-1.5 last:mb-0";
	}

	const style = {};
	if (width) style.width = width;
	if (height) style.height = height;

	return (
		<div
			className={`${baseClasses} ${variantClasses} ${className}`}
			style={style}
		/>
	);
};

export default Skeleton;

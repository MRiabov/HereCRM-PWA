import React from "react";

const Skeleton = ({
	variant = "text",
	width,
	height,
	className = "",
	...props
}) => {
	const baseClasses = "bg-gray-200 dark:bg-gray-700 animate-pulse";

	let variantClasses = "";

	switch (variant) {
		case "circular":
			variantClasses = "rounded-full";
			break;
		case "rectangular":
			variantClasses = "rounded-md";
			break;
		case "text":
		default:
			variantClasses = "rounded h-4 w-full";
			break;
	}

	const style = {};
	if (width) style.width = width;
	if (height) style.height = height;

	return (
		<div
			className={`${baseClasses} ${variantClasses} ${className}`}
			style={style}
			{...props}
		/>
	);
};

export default Skeleton;

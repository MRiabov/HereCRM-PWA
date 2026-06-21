import React from "react";

const Skeleton = ({
	variant = "text",
	width,
	height,
	className = "",
	children,
}) => {
	const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700/50";

	let variantClasses = "";
	switch (variant) {
		case "circular":
			variantClasses = "rounded-full";
			break;
		case "rectangular":
			variantClasses = "rounded-none";
			break;
		case "rounded":
			variantClasses = "rounded-xl";
			break;
		case "text":
		default:
			variantClasses = "rounded h-4 w-full";
			break;
	}

	const style = {
		width,
		height,
	};

	return (
		<div
			className={`${baseClasses} ${variantClasses} ${className}`}
			style={style}
		>
			{children}
		</div>
	);
};

export default Skeleton;

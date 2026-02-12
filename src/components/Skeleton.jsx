import React from "react";

/**
 * Skeleton loading component
 * @param {string} variant - 'text' | 'circular' | 'rectangular' | 'rounded'
 * @param {string} width - CSS width value
 * @param {string} height - CSS height value
 * @param {string} className - Additional classes
 */
const Skeleton = ({
	variant = "text",
	width,
	height,
	className = "",
	...props
}) => {
	const baseStyles = "animate-pulse bg-gray-200 dark:bg-gray-700/50";

	const variants = {
		text: "rounded mt-1 mb-1 h-4 w-full",
		circular: "rounded-full",
		rectangular: "",
		rounded: "rounded-md",
	};

	const style = {};
	if (width) style.width = width;
	if (height) style.height = height;

	return (
		<div
			className={`${baseStyles} ${variants[variant]} ${className}`}
			style={style}
			role="status"
			aria-label="Loading..."
			{...props}
		/>
	);
};

export default Skeleton;

import React from "react";

const Skeleton = ({
	variant = "text",
	className = "",
	width,
	height,
	...props
}) => {
	const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700/50";

	const variants = {
		text: "rounded h-4 w-full",
		circular: "rounded-full",
		rectangular: "rounded-none",
		rounded: "rounded-xl",
	};

	const classes = `${baseClasses} ${variants[variant] || variants.text} ${className}`;

	return (
		<div
			className={classes}
			style={{ width, height }}
			role="status"
			aria-label="Loading..."
			{...props}
		>
			<span className="sr-only">Loading...</span>
		</div>
	);
};

export default Skeleton;

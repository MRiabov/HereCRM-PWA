import React from "react";

const Skeleton = ({
	variant = "text",
	width,
	height,
	className = "",
	...props
}) => {
	const baseClasses = "bg-gray-200 dark:bg-gray-700 animate-pulse";

	const variantClasses = {
		text: "rounded h-4 w-full",
		circular: "rounded-full",
		rectangular: "rounded-none",
		rounded: "rounded-xl",
	};

	const style = {
		width,
		height,
	};

	return (
		<div
			className={`${baseClasses} ${variantClasses[variant] || ""} ${className}`}
			style={style}
			role="status"
			aria-label="Loading..."
			{...props}
		>
			<span className="sr-only">Loading...</span>
		</div>
	);
};

export default Skeleton;

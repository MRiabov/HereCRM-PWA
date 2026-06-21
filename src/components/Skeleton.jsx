const Skeleton = ({ variant = "text", className = "", ...props }) => {
	const baseClass = "animate-pulse bg-gray-200 dark:bg-gray-700 rounded";

	const variants = {
		text: "h-4 w-3/4",
		circular: "rounded-full",
		rectangular: "",
	};

	return (
		<div
			className={`${baseClass} ${variants[variant] || ""} ${className}`}
			{...props}
		/>
	);
};

export default Skeleton;

const Skeleton = ({ variant = "text", width, height, className = "" }) => {
	const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700";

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
			variantClasses = "rounded-md h-4 w-full";
			break;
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

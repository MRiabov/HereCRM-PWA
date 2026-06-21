import React from "react";

const Button = ({
	children,
	onClick,
	variant = "primary",
	type = "button",
	disabled = false,
	loading = false,
	icon,
	className = "",
	...props
}) => {
	const variants = {
		primary: "form-button-primary",
		secondary: "form-button-secondary",
		danger:
			"w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2",
		ghost:
			"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 font-medium px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2",
	};

	const baseClass = variants[variant] || variants.primary;

	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled || loading}
			className={`${baseClass} ${className} ${disabled || loading ? "opacity-70 cursor-not-allowed" : ""}`}
			{...props}
		>
			{loading ? (
				<div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
			) : (
				<>
					{icon && <span className="material-symbols-outlined">{icon}</span>}
					{children}
				</>
			)}
		</button>
	);
};

export default Button;

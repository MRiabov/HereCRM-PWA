import React, { forwardRef } from "react";

const Input = forwardRef(
	(
		{
			label,
			name,
			error,
			icon,
			className = "",
			containerClassName = "",
			type = "text",
			...props
		},
		ref,
	) => {
		return (
			<div className={`w-full ${containerClassName}`}>
				{label && (
					<label htmlFor={name} className="form-label">
						{label}
					</label>
				)}
				<div className="relative">
					{icon && (
						<div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
							<span className="material-symbols-outlined">{icon}</span>
						</div>
					)}
					<input
						ref={ref}
						id={name}
						name={name}
						type={type}
						className={`form-input ${icon ? "!pl-12" : ""} ${
							error
								? "border-error-red ring-1 ring-error-red focus:ring-error-red"
								: ""
						} ${className}`}
						{...props}
					/>
				</div>
				{error && (
					<p className="text-xs text-error-red mt-1.5 ml-1 flex items-center gap-1">
						<span className="material-symbols-outlined text-sm">error</span>
						{error}
					</p>
				)}
			</div>
		);
	},
);

Input.displayName = "Input";

export default Input;

import React, { forwardRef } from "react";

const Select = forwardRef(
	(
		{
			label,
			name,
			error,
			icon,
			options = [],
			className = "",
			containerClassName = "",
			children,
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
					<select
						ref={ref}
						id={name}
						name={name}
						className={`form-input appearance-none ${icon ? "!pl-12" : ""} ${
							error
								? "border-error-red ring-1 ring-error-red focus:ring-error-red"
								: ""
						} ${className}`}
						{...props}
					>
						{children ? (
							children
						) : (
							<>
								<option value="" disabled>
									Select...
								</option>
								{options.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</>
						)}
					</select>
					<div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
						<span className="material-symbols-outlined">expand_more</span>
					</div>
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

Select.displayName = "Select";

export default Select;

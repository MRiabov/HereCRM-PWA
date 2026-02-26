import React, { forwardRef } from "react";

const TextArea = forwardRef(
	(
		{ label, name, error, rows = 4, className = "", containerClassName = "", ...props },
		ref,
	) => {
		return (
			<div className={`w-full ${containerClassName}`}>
				{label && (
					<label htmlFor={name} className="form-label">
						{label}
					</label>
				)}
				<textarea
					ref={ref}
					id={name}
					name={name}
					rows={rows}
					className={`form-textarea ${
						error
							? "border-error-red ring-1 ring-error-red focus:ring-error-red"
							: ""
					} ${className}`}
					{...props}
				/>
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

TextArea.displayName = "TextArea";

export default TextArea;

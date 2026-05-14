import React from "react";

const EditableField = ({
	value,
	onChange,
	type = "text",
	className = "",
	formatDisplay,
    multiline = false,
	...props
}) => {
	const [isEditing, setIsEditing] = React.useState(false);
	const [tempValue, setTempValue] = React.useState(value);

	// Update tempValue if prop value changes externally
	React.useEffect(() => {
		setTempValue(value);
	}, [value]);

	const handleBlur = () => {
		setIsEditing(false);
		onChange(tempValue);
	};

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !multiline) {
            handleBlur();
        }
    };

	if (isEditing) {
        if (multiline) {
            return (
                <textarea
                    autoFocus
                    className={`w-full bg-slate-50 dark:bg-slate-700 border border-primary rounded px-1 outline-none min-h-[60px] ${className}`}
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    {...props}
                />
            );
        }
		return (
			<input
				autoFocus
				type={type}
				className={`w-full bg-slate-50 dark:bg-slate-700 border border-primary rounded px-1 outline-none ${className}`}
				value={tempValue}
				onChange={(e) => setTempValue(e.target.value)}
				onBlur={handleBlur}
				onKeyDown={handleKeyDown}
				{...props}
			/>
		);
	}

	return (
		<div
			className={`cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded transition-colors whitespace-pre-wrap ${className}`}
			onClick={() => setIsEditing(true)}
		>
			{formatDisplay ? (
				formatDisplay(value)
			) : value !== undefined && value !== null && value !== "" ? (
				value
			) : (
				<span className="text-gray-400 italic">{props.placeholder}</span>
			)}
		</div>
	);
};

export default EditableField;

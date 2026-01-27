import React from 'react';

const EditableField = ({ value, onChange, type = "text", className = "", formatDisplay, ...props }) => {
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
        if (e.key === 'Enter') {
            handleBlur();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
            setTempValue(value); // Revert to original prop value
        }
    };

    const handleDivKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); // Prevent page scroll on Space
            setIsEditing(true);
        }
    };

    if (isEditing) {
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
            role="button"
            tabIndex={0}
            className={`cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded transition-colors whitespace-pre-wrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${className}`}
            onClick={() => setIsEditing(true)}
            onKeyDown={handleDivKeyDown}
        >
            {formatDisplay ? formatDisplay(value) : value}
        </div>
    );
};

export default EditableField;

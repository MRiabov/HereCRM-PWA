import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileButton = () => {
	const navigate = useNavigate();
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen]);

	const toggleDropdown = () => setIsOpen(!isOpen);

	const handleNavigate = (path) => {
		setIsOpen(false);
		navigate(path);
	};

	return (
		<div className="relative" ref={dropdownRef}>
			<button
				type="button"
				onClick={toggleDropdown}
				className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 text-gray-600 dark:text-gray-300 active:scale-90 flex items-center justify-center overflow-hidden border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700"
				title="Profile & Settings"
			>
				<span className="material-icons-round text-3xl text-primary">
					account_circle
				</span>
			</button>

			{isOpen && (
				<div className="absolute right-0 mt-3 w-56 bg-white dark:bg-surface-dark rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.1)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-gray-800 py-2 z-50 animate-dropdown origin-top-right backdrop-blur-md">
					<div className="py-1">
						<button
							type="button"
							onClick={() => handleNavigate("/settings")}
							className="w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
						>
							<span className="material-icons-round text-lg text-gray-400">
								settings
							</span>
							Settings
						</button>

						<button
							type="button"
							onClick={() => handleNavigate("/ledger")}
							className="w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
						>
							<span className="material-icons-round text-lg text-gray-400">
								account_balance
							</span>
							Accounting
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default ProfileButton;

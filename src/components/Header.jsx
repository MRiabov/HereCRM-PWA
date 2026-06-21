import React from "react";
import { useNavigate } from "react-router-dom";
import ProfileButton from "./ProfileButton";
import BackendHealthAlert from "./BackendHealthAlert";

const Header = ({
	title,
	subtitle,
	icon,
	avatar,
	backButton = false,
	onBack,
	rightAction,
	showProfile = true,
	className = "",
	transparent = false,
}) => {
	const navigate = useNavigate();

	const handleBack = () => {
		if (onBack) {
			onBack();
		} else {
			navigate(-1);
		}
	};

	return (
		<header
			className={`px-6 pb-4 pt-12 flex items-center justify-between sticky top-0 z-30 transition-all duration-300 ${
				transparent
					? "bg-transparent border-transparent"
					: "bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
			} ${className}`}
		>
			<div className="flex items-center gap-3 min-w-0">
				{backButton && (
					<button
						onClick={handleBack}
						className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors shrink-0"
					>
						<span className="material-icons-round text-2xl">arrow_back</span>
					</button>
				)}

				{avatar && <div className="mr-1 shrink-0">{avatar}</div>}

				{!avatar &&
					icon &&
					(typeof icon === "string" ? (
						<div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-glow shrink-0">
							<span className="material-icons-round">{icon}</span>
						</div>
					) : (
						icon
					))}

				<div className="min-w-0">
					<h1
						className={`${
							backButton ? "text-lg" : "text-xl"
						} font-bold text-gray-900 dark:text-white leading-tight truncate`}
					>
						{title}
					</h1>
					{subtitle && (
						<div className="text-xs text-gray-500 dark:text-gray-400 font-medium truncate">
							{subtitle}
						</div>
					)}
				</div>
				<BackendHealthAlert />
			</div>

			<div className="flex items-center gap-2 shrink-0">
				{rightAction}
				{showProfile && <ProfileButton />}
			</div>
		</header>
	);
};

export default Header;

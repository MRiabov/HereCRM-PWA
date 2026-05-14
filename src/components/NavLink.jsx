import React from "react";
import { Link } from "react-router-dom";

const NavLink = ({ to, icon, label, active }) => (
	<Link
		to={to}
		className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 group relative ${active ? "text-primary scale-105" : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 active:scale-95"}`}
	>
		<span
			className={`material-icons-round text-2xl mb-1 transition-transform duration-200 ${active ? "drop-shadow-[0_2px_8px_rgba(25,230,94,0.3)]" : "group-hover:scale-110"}`}
		>
			{icon}
		</span>
		<span className={`text-[10px] font-medium ${active ? "font-bold" : ""}`}>
			{label}
		</span>
		<span
			className={`absolute bottom-1 w-1 h-1 rounded-full bg-primary transition-all duration-300 ${active ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
		/>
	</Link>
);

export default NavLink;

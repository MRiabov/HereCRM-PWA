import React from "react";
import { Link } from "react-router-dom";

const NavLink = ({ to, icon, label, active }) => (
	<Link
		to={to}
		className={`flex flex-col items-center justify-center w-full h-full transition-colors group ${active ? "text-primary" : "text-gray-400 dark:text-gray-500 hover:text-primary"}`}
	>
		<span
			className={`material-icons-round text-2xl mb-0.5 transition-transform ${active ? "" : "group-hover:scale-110"}`}
		>
			{icon}
		</span>
		<span className={`text-[10px] font-medium ${active ? "font-bold" : ""}`}>
			{label}
		</span>
	</Link>
);

export default NavLink;

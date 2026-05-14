import React, { useState, useEffect } from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted }) => {
	const [service, setService] = useState({
		name: "",
		description: "",
		price: "",
		...data,
	});

	useEffect(() => {
		if (data) {
			setService((prev) => ({ ...prev, ...data }));
		}
	}, [data]);

	const handleChange = (key, value) => {
		setService((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const handleExecute = () => {
		onExecute(tool, service);
	};

	if (tool === "DeleteServiceTool") {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="p-4 space-y-3">
					<h3 className="font-bold text-red-500">Delete Service?</h3>
					<p className="text-sm text-slate-600 dark:text-slate-400">
						Are you sure you want to delete the service:{" "}
						<strong>{service.name || "Unknown Service"}</strong>?
					</p>
					{!isExecuted && (
						<div className="flex gap-2">
							<button
								onClick={handleExecute}
								className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
							>
								Confirm Delete
							</button>
						</div>
					)}
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						design_services
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{tool === "AddServiceTool" ? "Add New Service" : "Edit Service"}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<div className="space-y-3">
					<div className="flex flex-col gap-1">
						<label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
							Service Name
						</label>
						<EditableField
							value={service.name}
							onChange={(val) => handleChange("name", val)}
							className="text-sm p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50"
							placeholder="Enter service name"
						/>
					</div>
					<div className="flex flex-col gap-1">
						<label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
							Price
						</label>
						<EditableField
							value={service.price}
							onChange={(val) => handleChange("price", Number(val))}
							type="number"
							className="text-sm p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50"
							placeholder="0.00"
						/>
					</div>
					<div className="flex flex-col gap-1">
						<label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
							Description
						</label>
						<EditableField
							value={service.description}
							onChange={(val) => handleChange("description", val)}
							className="text-sm p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50"
							placeholder="Enter description"
						/>
					</div>
				</div>
			</div>
			{!isExecuted && (
				<div className="p-3 pt-0">
					<button
						onClick={handleExecute}
						className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
					>
						<span>
							{tool === "AddServiceTool" ? "Create Service" : "Update Service"}
						</span>
						<span className="material-icons-round text-lg">check</span>
					</button>
				</div>
			)}
		</div>
	);
};

export default ManageServiceCard;

import React, { useState } from "react";
import { api } from "../../../services/api";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isEdit = tool === "EditServiceTool";
	const isDelete = tool === "DeleteServiceTool";
	const isAdd = tool === "AddServiceTool";

	const [formData, setFormData] = useState({
		name: data?.name || "",
		description: data?.description || "",
		default_price: data?.default_price || data?.price || "",
		estimated_duration: data?.estimated_duration || data?.duration || 60,
	});

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(isExecuted);

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]:
				name === "default_price" || name === "estimated_duration"
					? value === ""
						? ""
						: parseFloat(value)
					: value,
		}));
	};

	const handleSubmit = async () => {
		setLoading(true);
		setError(null);
		try {
			if (isAdd) {
				await api.createService(formData);
			} else if (isEdit) {
				if (!data?.id) throw new Error("Service ID is missing for edit");
				await api.updateService(data.id, formData);
			} else if (isDelete) {
				if (!data?.id) throw new Error("Service ID is missing for delete");
				await api.deleteService(data.id);
			}

			setSuccess(true);
			if (onExecute) onExecute(tool, { ...data, ...formData });
		} catch (err) {
			console.error(`Failed to execute ${tool}:`, err);
			setError(err.message || "An error occurred");
		} finally {
			setLoading(false);
		}
	};

	if (success) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark p-4">
				<div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold mb-2">
					<span className="material-icons-round">check_circle</span>
					<span>
						Service {isAdd ? "Added" : isEdit ? "Updated" : "Deleted"} Successfully
					</span>
				</div>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					{isDelete
						? `Service "${data.name || "Unknown"}" has been removed.`
						: `Service "${formData.name}" has been ${isAdd ? "created" : "updated"}.`}
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						{isDelete ? "delete" : isEdit ? "edit" : "add_circle"}
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						{isDelete ? "Delete Service" : isEdit ? "Edit Service" : "New Service"}
					</span>
				</div>
			</div>

			<div className="p-4 space-y-4">
				{isDelete ? (
					<div className="text-sm text-gray-700 dark:text-gray-300">
						<p>Are you sure you want to delete this service?</p>
						<div className="mt-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-100 dark:border-red-900/30">
							<p className="font-bold text-red-700 dark:text-red-400">
								{data?.name || "Unknown Service"}
							</p>
							{data?.price && (
								<p className="text-xs text-red-600 dark:text-red-500">
									${data.price}
								</p>
							)}
						</div>
					</div>
				) : (
					<div className="space-y-3">
						<div>
							<label className="text-xs font-bold text-gray-500 uppercase">
								Name
							</label>
							<input
								name="name"
								value={formData.name}
								onChange={handleInputChange}
								className="w-full mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm"
								placeholder="Service Name"
							/>
						</div>
						<div className="grid grid-cols-2 gap-3">
							<div>
								<label className="text-xs font-bold text-gray-500 uppercase">
									Price ($)
								</label>
								<input
									name="default_price"
									type="number"
									value={formData.default_price}
									onChange={handleInputChange}
									className="w-full mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm"
									placeholder="0.00"
								/>
							</div>
							<div>
								<label className="text-xs font-bold text-gray-500 uppercase">
									Duration (min)
								</label>
								<input
									name="estimated_duration"
									type="number"
									value={formData.estimated_duration}
									onChange={handleInputChange}
									className="w-full mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm"
									placeholder="60"
								/>
							</div>
						</div>
						<div>
							<label className="text-xs font-bold text-gray-500 uppercase">
								Description
							</label>
							<textarea
								name="description"
								value={formData.description}
								onChange={handleInputChange}
								rows="2"
								className="w-full mt-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm resize-none"
								placeholder="Service Description"
							/>
						</div>
					</div>
				)}

				{error && (
					<div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/30">
						{error}
					</div>
				)}

				<button
					onClick={handleSubmit}
					disabled={loading}
					className={`w-full py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 font-semibold text-white ${
						isDelete
							? "bg-red-500 hover:bg-red-600"
							: "bg-primary hover:bg-blue-600"
					} disabled:opacity-50 disabled:cursor-not-allowed`}
				>
					{loading ? (
						<div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
					) : (
						<>
							<span className="material-icons-round">
								{isDelete ? "delete" : "save"}
							</span>
							<span>
								{isDelete
									? "Delete Service"
									: isAdd
										? "Create Service"
										: "Update Service"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;

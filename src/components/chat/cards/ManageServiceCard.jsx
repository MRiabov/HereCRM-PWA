import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [services, setServices] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isAdding, setIsAdding] = useState(false);
	const [newService, setNewService] = useState({
		name: "",
		price: "",
		description: "",
	});

	// biome-ignore lint/correctness/useExhaustiveDependencies: loadServices is stable
	useEffect(() => {
		loadServices();
	}, []);

	// If tool is AddServiceTool and has data, prepopulate new service form
	useEffect(() => {
		if (tool === "AddServiceTool" && data && !isExecuted) {
			setIsAdding(true);
			setNewService({
				name: data.name || "",
				price: data.price || "",
				description: data.description || "",
			});
		}
	}, [tool, data, isExecuted]);

	const loadServices = async () => {
		try {
			const list = await api.listServices();
			setServices(list);
		} catch (_err) {
			setError("Failed to load services");
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async () => {
		try {
			await api.createService(newService);
			setNewService({ name: "", price: "", description: "" });
			setIsAdding(false);
			loadServices();
			if (tool === "AddServiceTool") {
				onExecute(tool, newService);
			}
		} catch (_err) {
			setError("Failed to create service");
		}
	};

	const handleDelete = async (id) => {
		try {
			await api.deleteService(id);
			loadServices();
		} catch (_err) {
			setError("Failed to delete service");
		}
	};

	const handleUpdate = async (id, field, value) => {
		try {
			// Find service locally to update optimistically or find it to get full object?
			// API updateService likely takes partial data or full data. I'll assume partial.
			await api.updateService(id, { [field]: value });
			loadServices();
		} catch (_err) {
			setError("Failed to update service");
		}
	};

	if (loading) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card p-4 animate-pulse">
				<div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
				<div className="space-y-3">
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
					<div className="h-10 bg-slate-100 dark:bg-slate-800 rounded"></div>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-emerald-600 text-sm bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-md">
						design_services
					</span>
					<span className="text-xs font-bold text-emerald-600 tracking-wide uppercase">
						Manage Services
					</span>
				</div>
				<button
					type="button"
					onClick={() => setIsAdding(!isAdding)}
					className="text-xs font-semibold text-primary hover:text-green-700 transition-colors"
				>
					{isAdding ? "Cancel" : "+ Add Service"}
				</button>
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 rounded text-xs">
						{error}
					</div>
				)}

				{isAdding && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 space-y-3 animate-in slide-in-from-top-2">
						<div>
							<label className="text-xs font-medium text-slate-500 uppercase">
								Name
								<input
									type="text"
									value={newService.name}
									onChange={(e) =>
										setNewService({ ...newService, name: e.target.value })
									}
									className="w-full text-sm p-2 rounded border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 mt-1"
									placeholder="Service Name"
								/>
							</label>
						</div>
						<div>
							<label className="text-xs font-medium text-slate-500 uppercase">
								Price
								<input
									type="number"
									value={newService.price}
									onChange={(e) =>
										setNewService({ ...newService, price: e.target.value })
									}
									className="w-full text-sm p-2 rounded border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 mt-1"
									placeholder="0.00"
								/>
							</label>
						</div>
						<div>
							<label className="text-xs font-medium text-slate-500 uppercase">
								Description
								<input
									type="text"
									value={newService.description}
									onChange={(e) =>
										setNewService({ ...newService, description: e.target.value })
									}
									className="w-full text-sm p-2 rounded border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 mt-1"
									placeholder="Description"
								/>
							</label>
						</div>
						<button
							type="button"
							onClick={handleAdd}
							className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded shadow-sm text-sm"
						>
							Add Service
						</button>
					</div>
				)}

				<div className="space-y-2">
					{services.length === 0 && !isAdding && (
						<p className="text-sm text-slate-500 text-center italic">
							No services found.
						</p>
					)}
					{services.map((service) => (
						<div
							key={service.id}
							className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg border border-slate-100 dark:border-slate-700 group"
						>
							<div className="flex-1 min-w-0 mr-4">
								<div className="flex items-center gap-2 mb-1">
									<EditableField
										value={service.name}
										onChange={(val) => handleUpdate(service.id, "name", val)}
										className="font-medium text-slate-800 dark:text-white truncate"
									/>
									<span className="text-slate-300 dark:text-slate-600">•</span>
									<div className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
										$
										<EditableField
											value={service.price}
											type="number"
											onChange={(val) => handleUpdate(service.id, "price", val)}
										/>
									</div>
								</div>
								<EditableField
									value={service.description}
									onChange={(val) =>
										handleUpdate(service.id, "description", val)
									}
									className="text-xs text-slate-500 dark:text-slate-400 truncate block"
									placeholder="No description"
								/>
							</div>
							<button
								type="button"
								onClick={() => handleDelete(service.id)}
								className="text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
								title="Delete Service"
							>
								<span className="material-icons-round text-lg">delete</span>
							</button>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ManageServiceCard;

import React, { useState, useEffect } from "react";
import {
	useNavigate,
	useParams,
	useSearchParams,
	useLocation,
} from "react-router-dom";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import AddressAutocomplete from "../components/AddressAutocomplete";
import FormLayout from "../components/ui/FormLayout";
import Input from "../components/ui/Input";
import TextArea from "../components/ui/TextArea";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";

const NewJobScreen = () => {
	const navigate = useNavigate();
	const { id } = useParams();
	const location = useLocation();
	const [searchParams] = useSearchParams();
	const customerIdParam = searchParams.get("customerId");
	const isEditing = !!id;
	const { settings, employees, isSingleUserBusiness } = useSettings();
	const { showToast } = useToast();

	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		propertyAddress: "",
		phone: "",
		email: "",
		jobTitle: "",
		instructions: "",
		scheduledDate: "",
		scheduledTime: "",
		estimatedDuration: 60,
	});
	const [geocodedData, setGeocodedData] = useState(null);
	const [geocoding, setGeocoding] = useState(false);

	const [selectedCustomerId, setSelectedCustomerId] = useState(null);
	const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
	const [showPhoneInput, setShowPhoneInput] = useState(false);
	const [showEmailInput, setShowEmailInput] = useState(false);
	const [catalog, setCatalog] = useState([]);
	const [errors, setErrors] = useState({});

	const [lineItems, setLineItems] = useState([
		{ id: Date.now(), description: "", quantity: 1, unitPrice: 0 },
	]);

	useEffect(() => {
		// If only one employee and it's a new job, auto-select
		if (
			isSingleUserBusiness &&
			employees.length === 1 &&
			!id &&
			!selectedEmployeeId
		) {
			setSelectedEmployeeId(employees[0].id);
		}
	}, [id, selectedEmployeeId, isSingleUserBusiness, employees]);

	useEffect(() => {
		if (id) {
			const fetchJob = async () => {
				setLoading(true);
				try {
					const data = await api.getJob(id);

					// Robust name handling
					let fName = data.customer?.first_name || "";
					let lName = data.customer?.last_name || "";
					if (!fName && !lName && data.customer?.name) {
						const parts = data.customer.name.trim().split(" ");
						fName = parts[0];
						if (parts.length > 1) {
							lName = parts.slice(1).join(" ");
						}
					}

					// Map API response to form
					setFormData({
						firstName: fName,
						lastName: lName,
						propertyAddress: data.location || data.address || "",
						phone: data.customer?.phone || "",
						email: data.customer?.email || "",
						jobTitle: data.description || "",
						instructions: data.notes || data.instructions || "",
						scheduledDate: data.scheduled_at
							? data.scheduled_at.split("T")[0]
							: new Date().toISOString().split("T")[0],
						scheduledTime: data.scheduled_at
							? data.scheduled_at.split("T")[1].substring(0, 5)
							: (() => {
									const now = new Date();
									const mins = now.getMinutes();
									const roundedMins = Math.round(mins / 30) * 30;
									now.setMinutes(roundedMins);
									return now.toTimeString().substring(0, 5);
								})(),
						estimatedDuration: data.estimated_duration || 60,
					});

					if (data.customer?.id) setSelectedCustomerId(data.customer.id);
					if (data.employee?.id) setSelectedEmployeeId(data.employee.id);
					if (data.customer?.phone) setShowPhoneInput(true);
					if (data.customer?.email) setShowEmailInput(true);

					if (data.line_items && data.line_items.length > 0) {
						setLineItems(
							data.line_items.map((item) => ({
								id: item.id || Date.now() + Math.random(),
								description: item.description || item.name || "",
								quantity: item.quantity || 1,
								unitPrice: item.unit_price || item.price || 0,
								serviceId: item.service_id,
							})),
						);
					}
				} catch (err) {
					console.error("Failed to load job:", err);
					showToast("Failed to load job details. Please try again.");
				} finally {
					setLoading(false);
				}
			};
			fetchJob();
		} else if (customerIdParam) {
			setSelectedCustomerId(customerIdParam);
			const fetchCustomer = async () => {
				setLoading(true);
				try {
					const data = await api.getCustomer(customerIdParam);

					// Robust name handling
					let fName = data.first_name || "";
					let lName = data.last_name || "";
					if (!fName && !lName && data.name) {
						const parts = data.name.trim().split(" ");
						fName = parts[0];
						if (parts.length > 1) {
							lName = parts.slice(1).join(" ");
						}
					}

					setFormData((prev) => ({
						...prev,
						firstName: fName,
						lastName: lName,
						propertyAddress:
							data.street || data.address || data.full_address || "",
						phone: data.phone || "",
						email: data.email || "",
					}));
					if (data.phone) setShowPhoneInput(true);
					if (data.email) setShowEmailInput(true);
				} catch (err) {
					console.error("Failed to load customer for pre-fill:", err);
				} finally {
					setLoading(false);
				}
			};
			fetchCustomer();
		}
	}, [id, customerIdParam]);

	useEffect(() => {
		const scrollTo = searchParams.get("scrollTo");
		if (scrollTo && !loading) {
			setTimeout(() => {
				const element = document.getElementById(scrollTo);
				if (element) {
					element.scrollIntoView({ behavior: "smooth" });
				}
			}, 500);
		}
	}, [searchParams, loading]);

	useEffect(() => {
		if (!isEditing && !id && !customerIdParam) {
			const defaultChoice = settings?.workflow_job_creation_default;
			if (
				defaultChoice === "scheduled_today" ||
				defaultChoice === "mark_done"
			) {
				const now = new Date();
				const dateStr = now.toISOString().split("T")[0];

				// Round to nearest 30 mins
				const mins = now.getMinutes();
				const roundedMins = Math.round(mins / 30) * 30;
				now.setMinutes(roundedMins);
				now.setSeconds(0);

				const timeStr = now.toTimeString().substring(0, 5);

				setFormData((prev) => ({
					...prev,
					scheduledDate: dateStr,
					scheduledTime: timeStr,
				}));
			}
		}
	}, [settings?.workflow_job_creation_default, isEditing, id, customerIdParam]);

	useEffect(() => {
		const fetchCatalog = async () => {
			try {
				const services = await api.listServices();
				setCatalog(services);
			} catch (err) {
				console.error("Failed to fetch service catalog:", err);
			}
		};
		fetchCatalog();
	}, []);

	const handlePreviewAddress = async () => {
		if (!formData.propertyAddress.trim()) return;
		setGeocoding(true);
		try {
			const data = await api.geocode({ address: formData.propertyAddress });
			setGeocodedData(data);
			if (data.full_address) {
				setFormData((prev) => ({
					...prev,
					propertyAddress: data.full_address,
				}));
			}
		} catch (err) {
			console.error("Geocoding failed:", err);
		} finally {
			setGeocoding(false);
		}
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		// Clear error when user types
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: null }));
		}
	};

	const addLineItem = () => {
		setLineItems([
			...lineItems,
			{
				id: Date.now(),
				description: "",
				quantity: 1,
				unitPrice: 0,
				serviceId: null,
			},
		]);
	};

	const calculateEstimatedDuration = (currentLineItems) => {
		let totalDuration = 0;
		currentLineItems.forEach((item) => {
			if (item.serviceId) {
				const catalogItem = catalog.find((c) => c.id === item.serviceId);
				if (catalogItem && catalogItem.estimated_duration) {
					totalDuration += catalogItem.estimated_duration * item.quantity;
				}
			}
		});
		return totalDuration;
	};

	const updateLineItem = (id, field, value) => {
		setLineItems((items) => {
			const newItems = items.map((item) => {
				if (item.id === id) {
					const updates = { [field]: value };

					// If description changes, check if it matches a catalog item to auto-fill price and service_id
					if (field === "description") {
						const catalogItem = catalog.find((c) => c.name === value);
						if (catalogItem) {
							updates.unitPrice = catalogItem.default_price;
							updates.serviceId = catalogItem.id;
						} else {
							// If user typed something else, clear serviceId
							updates.serviceId = null;
						}
					}

					return { ...item, ...updates };
				}
				return item;
			});

			// Auto-calculate duration if something affecting it changed
			if (field === "description" || field === "quantity") {
				const newDuration = calculateEstimatedDuration(newItems);
				if (newDuration > 0) {
					setFormData((prev) => ({ ...prev, estimatedDuration: newDuration }));
				}
			}

			return newItems;
		});
	};

	const removeLineItem = (id) => {
		if (lineItems.length > 1) {
			setLineItems((items) => {
				const newItems = items.filter((item) => item.id !== id);
				const newDuration = calculateEstimatedDuration(newItems);
				if (newDuration > 0) {
					setFormData((prev) => ({ ...prev, estimatedDuration: newDuration }));
				}
				return newItems;
			});
		}
	};

	const calculateTotal = () => {
		return lineItems.reduce((sum, item) => {
			const qty = parseFloat(item.quantity) || 0;
			const price = parseFloat(item.unitPrice) || 0;
			return sum + qty * price;
		}, 0);
	};

	const [touched, setTouched] = useState({});

	const validateField = (name, value) => {
		let error = null;
		if (
			name === "firstName" &&
			!selectedCustomerId &&
			!value?.trim() &&
			!formData.lastName?.trim()
		) {
			error = "First name is required";
		}
		if (name === "propertyAddress" && !value?.trim()) {
			error = "Please enter a valid address";
		}
		return error;
	};

	const handleBlur = (e) => {
		const { name, value } = e.target;
		setTouched((prev) => ({ ...prev, [name]: true }));
		const error = validateField(name, value);
		setErrors((prev) => ({ ...prev, [name]: error }));
	};

	const validateForm = () => {
		const newErrors = {};

		let error = validateField("firstName", formData.firstName);
		if (error) newErrors.firstName = error;

		error = validateField("propertyAddress", formData.propertyAddress);
		if (error) newErrors.propertyAddress = error;

		// Line item validation
		const lineItemErrors = lineItems.map((item) => {
			if (!item.description?.trim()) return "Description is required";
			return null;
		});
		if (lineItemErrors.some((e) => e !== null)) {
			newErrors.lineItems = lineItemErrors;
		}

		setErrors(newErrors);
		setTouched({ firstName: true, propertyAddress: true });
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async () => {
		if (!validateForm()) {
			showToast("Please fix the errors below to continue.");
			// Scroll to top to see errors if needed, though they are inline
			window.scrollTo({ top: 0, behavior: "smooth" });
			return;
		}
		setLoading(true);

		try {
			let customerId = selectedCustomerId;

			// If no customer is selected, create a new one first
			if (!customerId) {
				const newCustomer = await api.createCustomer({
					name: `${formData.firstName} ${formData.lastName}`.trim(),
					phone: formData.phone,
					email: formData.email,
					street: formData.propertyAddress,
					pipeline_stage: "NOT_CONTACTED",
				});
				customerId = newCustomer.id;
				setSelectedCustomerId(customerId);
			}

			const jobPayload = {
				customer_id: isNaN(parseInt(customerId))
					? customerId
					: parseInt(customerId),
				description: formData.jobTitle || "", // Backend will handle default if empty
				location: formData.propertyAddress,
				notes: formData.instructions,
				employee_id: selectedEmployeeId ? parseInt(selectedEmployeeId) : null,
				items: lineItems.map((item) => ({
					description: item.description,
					quantity: parseFloat(item.quantity) || 0,
					unit_price: parseFloat(item.unitPrice) || 0,
					service_id: item.serviceId,
				})),
				total: calculateTotal(),
				estimated_duration: parseInt(formData.estimatedDuration) || 60,
			};

			if (formData.scheduledDate && formData.scheduledTime) {
				jobPayload.scheduled_at = `${formData.scheduledDate}T${formData.scheduledTime}:00`;
				jobPayload.status = "SCHEDULED";
			}

			if (isEditing) {
				await api.updateJob(id, jobPayload);
			} else {
				await api.createJob(jobPayload);
			}
			navigate(-1);
		} catch (err) {
			console.error("Failed to save job:", err);
			showToast(
				`Failed to ${isEditing ? "update" : "create"} job: ` + err.message,
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<FormLayout
			title={isEditing ? "Edit job" : "New job"}
			loading={loading}
			actions={
				<Button
					onClick={handleSubmit}
					loading={loading}
					icon={isEditing ? "save" : "add_circle"}
				>
					{isEditing ? "Save Changes" : "Create Job"}
				</Button>
			}
			error={
				Object.keys(errors).length > 0
					? "Please fix the errors below to continue."
					: null
			}
		>
			<div className="space-y-8">
				{/* Client Info */}
				<section>
					<h2 className="form-section-title">Client info</h2>
					<div className="space-y-4">
						<Button
							variant="secondary"
							onClick={() =>
								navigate(
									`/search?selectMode=customer&returnTo=${encodeURIComponent(location.pathname + location.search)}`,
								)
							}
							icon="search"
						>
							Select Existing Client
						</Button>

						<div className="flex gap-4 items-start pt-2">
							<div className="pt-3.5 text-gray-400 shrink-0">
								<span className="material-symbols-outlined">contact_page</span>
							</div>
							<div className="flex-1 space-y-4">
								<Input
									name="firstName"
									value={formData.firstName}
									onChange={handleInputChange}
									onBlur={handleBlur}
									error={errors.firstName}
									placeholder="First name"
								/>
								<Input
									name="lastName"
									value={formData.lastName}
									onChange={handleInputChange}
									placeholder={errors.lastName || "Last name"}
									error={errors.lastName}
								/>
								<div className="space-y-2">
									<AddressAutocomplete
										value={formData.propertyAddress}
										onChange={(val) => {
											setFormData((prev) => ({
												...prev,
												propertyAddress: val,
											}));
											if (errors.propertyAddress)
												setErrors((prev) => ({
													...prev,
													propertyAddress: null,
												}));
										}}
										className={`w-full ${errors.propertyAddress ? "has-error" : ""}`}
										placeholder="Property address"
										hasIcon={false}
										inputName="propertyAddress"
										onBlur={(e) =>
											handleBlur({
												target: {
													name: "propertyAddress",
													value: formData.propertyAddress,
												},
											})
										}
									/>
									{errors.propertyAddress && (
										<p className="text-xs text-error-red mt-1.5 ml-1 flex items-center gap-1">
											<span className="material-symbols-outlined text-sm">
												error
											</span>
											{errors.propertyAddress}
										</p>
									)}
									<button
										type="button"
										onClick={handlePreviewAddress}
										disabled={geocoding || !formData.propertyAddress.trim()}
										className="text-xs font-bold text-primary hover:text-primary-dark disabled:opacity-50 flex items-center gap-1"
									>
										{geocoding ? (
											"Checking..."
										) : (
											<>
												<span className="material-symbols-outlined text-sm">
													map
												</span>{" "}
												Preview on Map
											</>
										)}
									</button>
									{geocodedData && geocodedData.latitude && (
										<div className="mt-2 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
											<a
												href={`https://www.google.com/maps?q=${geocodedData.latitude},${geocodedData.longitude}`}
												target="_blank"
												rel="noopener noreferrer"
												className="block relative group"
											>
												<img
													src={`https://static-maps.yandex.ru/1.x/?ll=${geocodedData.longitude},${geocodedData.latitude}&size=450,150&z=14&l=map&pt=${geocodedData.longitude},${geocodedData.latitude},pm2rdm`}
													alt="Location Preview"
													className="w-full h-[100px] object-cover"
												/>
												<div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
													<span className="bg-white/90 dark:bg-gray-800/90 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
														OPEN IN GOOGLE MAPS
													</span>
												</div>
											</a>
										</div>
									)}
								</div>
							</div>
						</div>

						{showPhoneInput ? (
							<div className="flex gap-4 items-start">
								<div className="pt-3.5 text-gray-400 shrink-0">
									<span className="material-symbols-outlined">call</span>
								</div>
								<div className="flex-1">
									<Input
										name="phone"
										value={formData.phone}
										onChange={handleInputChange}
										placeholder="Phone number"
										type="tel"
										autoFocus
									/>
								</div>
							</div>
						) : (
							<button
								onClick={() => setShowPhoneInput(true)}
								className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity w-full text-left"
							>
								<span className="material-symbols-outlined text-gray-400">
									call
								</span>
								<span className="text-success-green font-medium">
									Add Phone Number
								</span>
							</button>
						)}

						{showEmailInput ? (
							<div className="flex gap-4 items-start">
								<div className="pt-3.5 text-gray-400 shrink-0">
									<span className="material-symbols-outlined">mail</span>
								</div>
								<div className="flex-1">
									<Input
										name="email"
										value={formData.email}
										onChange={handleInputChange}
										placeholder="Email address"
										type="email"
										autoFocus
									/>
								</div>
							</div>
						) : (
							<button
								onClick={() => setShowEmailInput(true)}
								className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity w-full text-left"
							>
								<span className="material-symbols-outlined text-gray-400">
									mail
								</span>
								<span className="text-success-green font-medium">
									Add Email
								</span>
							</button>
						)}
					</div>
				</section>

				<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />

				{/* Line Items */}
				<section>
					<h2 className="form-section-title">Line Items</h2>
					<div className="space-y-4">
						{lineItems.map((item) => (
							<div
								key={item.id}
								className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl space-y-3"
							>
								<input
									placeholder="Description"
									list="service-catalog"
									value={item.description}
									onChange={(e) => {
										updateLineItem(item.id, "description", e.target.value);
										if (errors.lineItems) {
											const newLIErrors = [...errors.lineItems];
											newLIErrors[
												lineItems.findIndex((li) => li.id === item.id)
											] = null;
											setErrors((prev) => ({
												...prev,
												lineItems: newLIErrors,
											}));
										}
									}}
									autoComplete="off"
									className={`w-full px-3 py-2 rounded-lg border bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white ${
										errors.lineItems?.[
											lineItems.findIndex((li) => li.id === item.id)
										]
											? "border-error-red ring-1 ring-error-red"
											: "border-gray-200 dark:border-gray-700"
									}`}
								/>
								{errors.lineItems?.[
									lineItems.findIndex((li) => li.id === item.id)
								] && (
									<p className="text-[10px] text-error-red font-bold mt-1 ml-1">
										{
											errors.lineItems[
												lineItems.findIndex((li) => li.id === item.id)
											]
										}
									</p>
								)}
								<datalist id="service-catalog">
									{catalog.map((catItem, idx) => (
										<option key={idx} value={catItem.name} />
									))}
								</datalist>
								<div className="flex gap-3">
									<div className="w-20">
										<label
											htmlFor={`qty-${item.id}`}
											className="text-[10px] text-gray-500 uppercase font-bold mb-1 block"
										>
											Qty
										</label>
										<input
											id={`qty-${item.id}`}
											type="number"
											value={item.quantity}
											onChange={(e) =>
												updateLineItem(item.id, "quantity", e.target.value)
											}
											autoComplete="off"
											className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white text-center"
										/>
									</div>
									<div className="flex-1">
										<label
											htmlFor={`price-${item.id}`}
											className="text-[10px] text-gray-500 uppercase font-bold mb-1 block"
										>
											Unit Price
										</label>
										<div className="relative">
											<span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
												$
											</span>
											<input
												id={`price-${item.id}`}
												type="number"
												value={item.unitPrice}
												onChange={(e) =>
													updateLineItem(item.id, "unitPrice", e.target.value)
												}
												autoComplete="off"
												className="w-full pl-6 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white"
											/>
										</div>
									</div>
									<div className="w-24 text-right">
										<label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">
											Total
										</label>
										<p className="py-2 font-bold text-gray-900 dark:text-white">
											$
											{(
												(parseFloat(item.quantity) || 0) *
												(parseFloat(item.unitPrice) || 0)
											).toFixed(2)}
										</p>
									</div>
								</div>
								{lineItems.length > 1 && (
									<button
										onClick={() => removeLineItem(item.id)}
										className="text-red-500 text-xs font-medium flex items-center gap-1 hover:opacity-80"
									>
										<span className="material-symbols-outlined text-sm">
											delete
										</span>{" "}
										Remove Item
									</button>
								)}
							</div>
						))}

						<button
							onClick={addLineItem}
							className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 font-medium hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
						>
							<span className="material-symbols-outlined">add</span>
							Add Line Item
						</button>

						<div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800">
							<span className="text-lg font-bold text-gray-900 dark:text-white">
								Total
							</span>
							<span className="text-2xl font-black text-primary">
								${calculateTotal().toFixed(2)}
							</span>
						</div>
					</div>
				</section>

				<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />

				{/* Comments */}
				<section>
					<h2 className="form-section-title">Comments</h2>
					<div className="space-y-4">
						<Input
							name="jobTitle"
							value={formData.jobTitle}
							onChange={handleInputChange}
							placeholder="Job title"
						/>
						<TextArea
							name="instructions"
							value={formData.instructions}
							onChange={handleInputChange}
							placeholder="Instructions"
							rows={3}
						/>
					</div>
				</section>

				{!isSingleUserBusiness && (
					<>
						<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />
						<section>
							<h2 className="form-section-title">Assignment</h2>
							<div className="space-y-4">
								<div className="flex gap-4 items-start">
									<div className="pt-3.5 text-gray-400 shrink-0">
										<span className="material-symbols-outlined">person</span>
									</div>
									<div className="flex-1">
										<Select
											value={selectedEmployeeId}
											onChange={(e) => setSelectedEmployeeId(e.target.value)}
											label="Assigned Technician"
										>
											<option value="">Unassigned</option>
											{(employees || []).map((emp) => (
												<option key={emp.id} value={emp.id}>
													{emp.name || emp.email}
												</option>
											))}
										</Select>
									</div>
								</div>
							</div>
						</section>
					</>
				)}

				<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />

				{/* Scheduling */}
				<section id="booking">
					<h2 className="form-section-title">Scheduling</h2>
					<div className="space-y-6">
						<div className="grid grid-cols-2 gap-4">
							<Input
								label="Date"
								name="scheduledDate"
								type="date"
								value={formData.scheduledDate}
								onChange={handleInputChange}
							/>
							<Input
								label="Time"
								name="scheduledTime"
								type="time"
								value={formData.scheduledTime}
								onChange={handleInputChange}
							/>
						</div>

						<div className="space-y-2">
							<div className="relative">
								<Input
									label="Estimated Duration (minutes)"
									name="estimatedDuration"
									type="number"
									min="1"
									step="15"
									value={formData.estimatedDuration}
									onChange={handleInputChange}
									placeholder="60"
									className="pr-12" // Add padding for "mins" suffix
								/>
								<div className="absolute right-4 top-[2.4rem] flex items-center gap-1.5 pointer-events-none">
									<span className="text-sm font-medium text-gray-400">
										mins
									</span>
								</div>
							</div>
							<div className="flex gap-2 mt-2">
								{[30, 60, 90, 120, 180].map((mins) => (
									<button
										key={mins}
										type="button"
										onClick={() =>
											setFormData((prev) => ({
												...prev,
												estimatedDuration: mins,
											}))
										}
										className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
											formData.estimatedDuration === mins
												? "bg-primary text-white"
												: "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
										}`}
									>
										{mins >= 60 ? `${mins / 60}h` : `${mins}m`}
									</button>
								))}
							</div>
						</div>
					</div>
				</section>
			</div>
		</FormLayout>
	);
};

export default NewJobScreen;

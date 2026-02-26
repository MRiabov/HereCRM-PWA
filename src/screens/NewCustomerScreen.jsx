import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api";
import { useToast } from "../context/ToastContext";
import AddressAutocomplete from "../components/AddressAutocomplete";
import FormLayout from "../components/ui/FormLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const NewCustomerScreen = () => {
	const navigate = useNavigate();
	const { id } = useParams();
	const { showToast } = useToast();
	const isEditing = !!id;

	const [loading, setLoading] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [errors, setErrors] = useState({});
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		company: "",
		mobilePhone: "",
		homePhone: "",
		email: "",
		address: "",
	});
	const [geocodedData, setGeocodedData] = useState(null);
	const [geocoding, setGeocoding] = useState(false);

	useEffect(() => {
		if (id) {
			const fetchCustomer = async () => {
				setLoading(true);
				try {
					const data = await api.getCustomer(id);

					// Robust name handling
					let fName = data.first_name || "";
					let lName = data.last_name || "";
					if (!fName && !lName && data.name) {
						const nameParts = data.name.trim().split(" ");
						fName = nameParts[0];
						if (nameParts.length > 1) {
							lName = nameParts.slice(1).join(" ");
						}
					}

					setFormData({
						firstName: fName,
						lastName: lName,
						company: data.company_name || data.company || "",
						mobilePhone: data.phone || data.mobile_phone || "",
						homePhone: data.home_phone || "",
						email: data.email || "",
						address: data.street || data.address || data.full_address || "",
					});
				} catch (err) {
					console.error("Failed to load customer:", err);
					showToast("Failed to load customer details. Please try again.");
				} finally {
					setLoading(false);
				}
			};
			fetchCustomer();
		}
	}, [id]);

	const handlePreviewAddress = async () => {
		if (!formData.address.trim()) return;
		setGeocoding(true);
		try {
			const data = await api.geocode({ address: formData.address });
			setGeocodedData(data);
			if (data.full_address) {
				setFormData((prev) => ({ ...prev, address: data.full_address }));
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
		if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
	};

	const handleSubmit = async () => {
		if (
			!formData.firstName?.trim() &&
			!formData.lastName?.trim() &&
			!formData.company?.trim()
		) {
			showToast("Please fix the errors below to continue.");
			setErrors({ firstName: "Name or Company is required" });
			return;
		}

		setSubmitting(true);
		try {
			const payload = {
				first_name: formData.firstName,
				last_name: formData.lastName,
				company_name: formData.company,
				phone: formData.mobilePhone,
				home_phone: formData.homePhone,
				email: formData.email,
				street: formData.address,
				...(!isEditing && { pipeline_stage: "NOT_CONTACTED" }),
			};

			if (isEditing) {
				await api.updateCustomer(id, payload);
			} else {
				await api.createCustomer(payload);
			}
			navigate(-1);
		} catch (err) {
			console.error("Failed to save customer:", err);
			showToast(
				`Failed to ${isEditing ? "update" : "create"} customer: ` + err.message,
			);
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<FormLayout
			title={isEditing ? "Edit Customer" : "New Customer"}
			loading={loading}
			actions={
				<Button
					onClick={handleSubmit}
					loading={submitting}
					icon={isEditing ? "save" : "person_add"}
				>
					{isEditing ? "Save Changes" : "Save Customer"}
				</Button>
			}
		>
			<div className="space-y-8">
				{/* Basic Info */}
				<section className="flex gap-4 items-start">
					<div className="pt-3.5 text-gray-400 shrink-0">
						<span className="material-symbols-outlined">person</span>
					</div>
					<div className="flex-1 space-y-4">
						<div className="grid grid-cols-2 gap-4">
							<Input
								label="First Name"
								name="firstName"
								value={formData.firstName}
								onChange={handleInputChange}
								error={errors.firstName}
								placeholder="e.g. John"
							/>
							<Input
								label="Last Name"
								name="lastName"
								value={formData.lastName}
								onChange={handleInputChange}
								placeholder="e.g. Doe"
							/>
						</div>
						<Input
							label="Company"
							name="company"
							value={formData.company}
							onChange={handleInputChange}
							placeholder="Company Name (Optional)"
						/>
					</div>
				</section>

				<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />

				{/* Contact Info */}
				<section className="flex gap-4 items-start">
					<div className="pt-3.5 text-gray-400 shrink-0">
						<span className="material-symbols-outlined">contact_phone</span>
					</div>
					<div className="flex-1 space-y-4">
						<Input
							label="Mobile Phone"
							name="mobilePhone"
							type="tel"
							value={formData.mobilePhone}
							onChange={handleInputChange}
							placeholder="(555) 000-0000"
						/>
						<Input
							label="Home Phone"
							name="homePhone"
							type="tel"
							value={formData.homePhone}
							onChange={handleInputChange}
							placeholder="(555) 000-0000"
						/>
						<Input
							label="Email Address"
							name="email"
							type="email"
							value={formData.email}
							onChange={handleInputChange}
							placeholder="john.doe@example.com"
						/>
					</div>
				</section>

				<div className="h-px bg-gray-100 dark:bg-gray-800 -mx-6" />

				{/* Address */}
				<section className="flex gap-4 items-start">
					<div className="pt-3.5 text-gray-400 shrink-0">
						<span className="material-symbols-outlined">location_on</span>
					</div>
					<div className="flex-1 space-y-4">
						<div>
							<label className="form-label" htmlFor="address-input">
								Physical Address
							</label>
							<AddressAutocomplete
								value={formData.address}
								onChange={(val) => {
									setFormData((prev) => ({ ...prev, address: val }));
									if (errors.address)
										setErrors((prev) => ({ ...prev, address: null }));
								}}
								hasIcon={false}
								placeholder="Street, City, State, Zip"
								className={errors.address ? "has-error" : ""}
								// Ensure id matches label for accessibility if possible, though AddressAutocomplete might manage its own
							/>
							{errors.address && (
								<p className="text-xs text-error-red mt-1.5 ml-1 flex items-center gap-1">
									<span className="material-symbols-outlined text-sm">
										error
									</span>
									{errors.address}
								</p>
							)}
							<div className="mt-2">
								<button
									type="button"
									onClick={handlePreviewAddress}
									disabled={geocoding || !formData.address.trim()}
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
							</div>
							{geocodedData && geocodedData.latitude && (
								<div className="mt-3 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
									<a
										href={`https://www.google.com/maps?q=${geocodedData.latitude},${geocodedData.longitude}`}
										target="_blank"
										rel="noopener noreferrer"
										className="block relative group"
									>
										<img
											src={`https://static-maps.yandex.ru/1.x/?ll=${geocodedData.longitude},${geocodedData.latitude}&size=450,150&z=14&l=map&pt=${geocodedData.longitude},${geocodedData.latitude},pm2rdm`}
											alt="Location Preview"
											className="w-full h-[120px] object-cover"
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
				</section>
			</div>
		</FormLayout>
	);
};

export default NewCustomerScreen;

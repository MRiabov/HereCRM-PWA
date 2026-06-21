import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useToast } from "../context/ToastContext";
import ActionModal from "../components/ActionModal";
import FormLayout from "../components/ui/FormLayout";
import Input from "../components/ui/Input";
import TextArea from "../components/ui/TextArea";
import Button from "../components/ui/Button";

const NewServiceScreen = () => {
	const navigate = useNavigate();
	const { showToast } = useToast();
	const [loading, setLoading] = useState(false);
	const [modalConfig, setModalConfig] = useState({
		isOpen: false,
		title: "",
		message: "",
		type: "info",
	});
	const [formData, setFormData] = useState({
		name: "",
		description: "",
		default_price: "",
		estimated_duration: 60,
	});
	const [errors, setErrors] = useState({});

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

	const handleSubmit = async (e) => {
		if (e) e.preventDefault();

		const newErrors = {};
		if (!formData.name?.trim()) newErrors.name = "Service Name is required";
		if (
			formData.default_price === "" ||
			formData.default_price === undefined ||
			formData.default_price === null
		)
			newErrors.default_price = "Price is required";

		if (Object.keys(newErrors).length > 0) {
			showToast("Please fix the errors below to continue.");
			setErrors(newErrors);
			return;
		}

		setLoading(true);
		try {
			await api.createService(formData); // Assuming createService exists in api
			showToast("Service created successfully!", "success");
			navigate(-1);
		} catch (err) {
			console.error("Failed to create service:", err);
			showToast("Failed to create service: " + err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<FormLayout
			title="New Service"
			loading={loading}
			actions={
				<Button onClick={handleSubmit} loading={loading} icon="save">
					Save Service
				</Button>
			}
		>
			<form onSubmit={handleSubmit} className="space-y-8">
				<section>
					<label className="form-section-title">Service Details</label>
					<div className="space-y-4">
						<Input
							label="Service Name *"
							name="name"
							value={formData.name}
							onChange={handleInputChange}
							error={errors.name}
							placeholder="e.g. Window Cleaning"
							required
						/>

						<div className="grid grid-cols-2 gap-4">
							<Input
								label="Price ($) *"
								name="default_price"
								type="number"
								value={formData.default_price}
								onChange={handleInputChange}
								error={errors.default_price}
								placeholder="0.00"
								step="0.01"
								required
							/>
							<Input
								label="Duration (min)"
								name="estimated_duration"
								type="number"
								value={formData.estimated_duration}
								onChange={handleInputChange}
								placeholder="60"
							/>
						</div>
					</div>
				</section>

				<section>
					<TextArea
						label="Description"
						name="description"
						value={formData.description}
						onChange={handleInputChange}
						placeholder="Add details about what this service includes..."
						rows={4}
					/>
				</section>
			</form>

			<ActionModal
				isOpen={modalConfig.isOpen}
				onClose={() => setModalConfig((prev) => ({ ...prev, isOpen: false }))}
				title={modalConfig.title}
				message={modalConfig.message}
				type={modalConfig.type}
			/>
		</FormLayout>
	);
};

export default NewServiceScreen;

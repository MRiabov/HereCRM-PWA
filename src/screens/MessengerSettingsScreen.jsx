import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import { api } from "../services/api";
import Header from "../components/Header";

const MessengerSettingsScreen = () => {
	const navigate = useNavigate();
	const { settings, fetchSettings, isOwner } = useSettings();
	const [loading, setLoading] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const [formData, setFormData] = useState({
		meta_access_token: "",
		waba_id: "",
		phone_number_id: "",
	});

	useEffect(() => {
		if (settings?.messenger_settings) {
			setFormData({
				meta_access_token: settings.messenger_settings.meta_access_token || "",
				waba_id: settings.messenger_settings.waba_id || "",
				phone_number_id: settings.messenger_settings.phone_number_id || "",
			});
		}
	}, [settings]);

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
		if (error) setError(null);
	};

	const handleSave = async () => {
		if (!isOwner) return;
		setSaving(true);
		setError(null);
		try {
			await api.updateBusinessSettings({
				messenger_settings: {
					...formData,
				},
			});
			await fetchSettings();
			navigate(-1);
		} catch (err) {
			console.error("Failed to save messenger settings:", err);
			setError(err.message);
		} finally {
			setSaving(false);
		}
	};

	const isConnected = settings?.messenger_settings?.is_connected;

	return (
		<div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
			<Header
				title="Messenger Settings"
				subtitle="Connect your Meta Business Account"
				backButton={true}
			/>

			<main className="flex-1 overflow-y-auto px-6 py-6 pb-12">
				<div className="max-w-md mx-auto space-y-8">
					{error && (
						<div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
							<span className="material-symbols-outlined text-red-600">
								error
							</span>
							<div>
								<p className="text-sm font-bold text-red-600">
									Validation Failed
								</p>
								<p className="text-xs text-red-500 mt-1">{error}</p>
							</div>
						</div>
					)}

					<section className="bg-white dark:bg-surface-dark p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft">
						<div className="flex items-center gap-4 mb-6">
							<div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl flex items-center justify-center">
								<span className="material-symbols-outlined text-3xl">
									campaign
								</span>
							</div>
							<div>
								<h2 className="text-lg font-bold text-gray-900 dark:text-white">
									Meta Integration
								</h2>
								<p className="text-xs text-gray-500">
									WhatsApp Business Platform (API)
								</p>
							</div>
						</div>

						<div className="space-y-6">
							<div
								className={`p-4 rounded-2xl flex items-center gap-3 ${
									isConnected
										? "bg-green-50 dark:bg-green-900/20 text-green-600 border border-green-100 dark:border-green-900/30"
										: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 border border-amber-100 dark:border-amber-900/30"
								}`}
							>
								<span className="material-symbols-outlined">
									{isConnected ? "check_circle" : "warning"}
								</span>
								<p className="text-sm font-bold">
									{isConnected
										? "WhatsApp is connected and ready."
										: "Setup required for broadcast campaigns."}
								</p>
							</div>

							<div className="space-y-4">
								<div>
									<label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 ml-1">
										Permanent Access Token
									</label>
									<input
										type="password"
										className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-4 text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-primary transition-all"
										placeholder="EAA..."
										value={formData.meta_access_token}
										onChange={(e) =>
											handleInputChange("meta_access_token", e.target.value)
										}
									/>
									<p className="text-[10px] text-gray-400 mt-2 px-1">
										Generate this in your Meta App Settings under "System Users".
									</p>
								</div>

								<div>
									<label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 ml-1">
										WhatsApp Business Account ID
									</label>
									<input
										type="text"
										className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-4 text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-primary transition-all"
										placeholder="1234567890..."
										value={formData.waba_id}
										onChange={(e) =>
											handleInputChange("waba_id", e.target.value)
										}
									/>
								</div>

								<div>
									<label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 ml-1">
										WhatsApp Phone Number ID
									</label>
									<input
										type="text"
										className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-4 text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-primary transition-all"
										placeholder="1234567890..."
										value={formData.phone_number_id}
										onChange={(e) =>
											handleInputChange("phone_number_id", e.target.value)
										}
									/>
								</div>
							</div>
						</div>
					</section>

					<section className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/20">
						<h3 className="font-bold text-blue-900 dark:text-blue-100 text-sm mb-2 flex items-center gap-2">
							<span className="material-symbols-outlined text-lg">info</span>
							How to get credentials?
						</h3>
						<ul className="text-xs text-blue-700 dark:text-blue-300 space-y-2 list-disc ml-4">
							<li>Go to developers.facebook.com and create a Business App.</li>
							<li>Add the "WhatsApp" product to your app.</li>
							<li>Connect your Meta Business Account and Phone Number.</li>
							<li>Create a System User and generate a Permanent Token.</li>
						</ul>
					</section>

					<button
						onClick={handleSave}
						disabled={saving || !isOwner}
						className={`w-full font-bold py-4 rounded-2xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 ${
							saving
								? "bg-gray-400 cursor-not-allowed"
								: "bg-primary hover:bg-primary-dark text-white shadow-blue-500/30"
						}`}
					>
						{saving ? "Saving Settings..." : "Update Credentials"}
					</button>
				</div>
			</main>
		</div>
	);
};

export default MessengerSettingsScreen;

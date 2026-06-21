import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import AddressAutocomplete from "../components/AddressAutocomplete";

const ProximitySearchScreen = () => {
	const navigate = useNavigate();
	const [jobs, setJobs] = useState([]);
	const [customers, setCustomers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [userLocation, setUserLocation] = useState(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const [jobsData, customersData] = await Promise.all([
					api.listJobs({ limit: 50 }),
					api.listCustomers({ limit: 50 }),
				]);

				const flatJobs = Array.isArray(jobsData)
					? jobsData.flatMap((group) => group.jobs || [])
					: jobsData.jobs || [];
				setJobs(flatJobs);
				setCustomers(customersData || []);
			} catch (error) {
				console.error("Error fetching proximity data:", error);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	const haversineDistance = (coords1, coords2) => {
		if (!coords1 || !coords2) return null;

		function toRad(x) {
			return (x * Math.PI) / 180;
		}

		const lat1 = coords1.lat;
		const lon1 = coords1.lon;
		const lat2 = coords2.lat;
		const lon2 = coords2.lon;

		const R = 3959; // radius in miles

		const x1 = lat2 - lat1;
		const dLat = toRad(x1);
		const x2 = lon2 - lon1;
		const dLon = toRad(x2);
		const a =
			Math.sin(dLat / 2) * Math.sin(dLat / 2) +
			Math.cos(toRad(lat1)) *
				Math.cos(toRad(lat2)) *
				Math.sin(dLon / 2) *
				Math.sin(dLon / 2);
		const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
		const d = R * c;

		return d;
	};

	const getSortedData = (data, type) => {
		if (!userLocation) return data.slice(0, 5); // Return first 5 if no location

		const dataWithDistance = data
			.map((item) => {
				let lat, lon;
				if (type === "job") {
					lat = item.latitude;
					lon = item.longitude;
				} else {
					// Assuming customers might have latitude/longitude or address coordinates
					// If not directly available, we might skip or check nested address object
					// Based on codebase, we'll check top level
					lat = item.latitude;
					lon = item.longitude;
				}

				if (lat && lon) {
					const dist = haversineDistance(userLocation, { lat, lon });
					return { ...item, _distance: dist };
				}
				return null;
			})
			.filter((item) => item !== null && item._distance !== null)
			.sort((a, b) => a._distance - b._distance);

		return dataWithDistance;
	};

	const sortedJobs = getSortedData(jobs, "job");
	const sortedCustomers = getSortedData(customers, "customer");

	return (
		<div className="flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
			<header className="pt-12 pb-4 px-4 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 shrink-0">
				<div className="flex items-center gap-3">
					<div className="flex-1">
						<AddressAutocomplete
							placeholder="Jobs near me..."
							className="text-sm font-medium"
							onSelect={(location) => {
								if (location && location.lat && location.lon) {
									setUserLocation({ lat: location.lat, lon: location.lon });
								}
							}}
							hasIcon={false}
						/>
					</div>
					<button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700">
						<span className="material-symbols-outlined">tune</span>
					</button>
				</div>
			</header>
			<main className="flex-1 overflow-y-auto no-scrollbar pb-24">
				<section className="w-full h-56 bg-blue-50 dark:bg-slate-800 relative overflow-hidden group">
					<div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none">
						<svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
							<defs>
								<pattern
									height="40"
									id="grid"
									patternUnits="userSpaceOnUse"
									width="40"
								>
									<path
										d="M 40 0 L 0 0 0 40"
										fill="none"
										stroke="currentColor"
										strokeWidth="1"
									></path>
								</pattern>
							</defs>
							<rect fill="url(#grid)" height="100%" width="100%"></rect>
						</svg>
					</div>
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-transform group-hover:scale-110">
						<div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
							<div className="w-3 h-3 bg-primary rounded-full border-2 border-white dark:border-surface-dark shadow-glow"></div>
						</div>
					</div>
					<div className="absolute top-12 right-24 text-primary animate-bounce">
						<span className="material-symbols-outlined text-3xl filled drop-shadow-md">
							location_on
						</span>
					</div>
					<div
						className="absolute bottom-12 left-16 text-primary animate-bounce"
						style={{ animationDelay: "0.5s" }}
					>
						<span className="material-symbols-outlined text-3xl filled drop-shadow-md">
							location_on
						</span>
					</div>
					<div className="absolute top-20 left-1/3 text-orange-500 animate-pulse">
						<span className="material-symbols-outlined text-3xl filled drop-shadow-md">
							person_pin_circle
						</span>
					</div>
					<div className="absolute bottom-4 right-4 flex flex-col gap-2">
						<button
                            onClick={() => {
                                if (navigator.geolocation) {
                                    navigator.geolocation.getCurrentPosition((position) => {
                                        setUserLocation({
                                            lat: position.coords.latitude,
                                            lon: position.coords.longitude
                                        });
                                    });
                                }
                            }}
                            className="w-10 h-10 bg-white dark:bg-surface-dark rounded-xl shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
							<span className="material-symbols-outlined">my_location</span>
						</button>
					</div>
					<div className="absolute top-4 left-4 z-20">
						<span className="px-3 py-1 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-800">
							Map View
						</span>
					</div>
				</section>

				<div className="px-4 py-6 space-y-6">
					<div>
						<div className="flex items-center justify-between mb-3 px-1">
							<h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
								Jobs Near You ({sortedJobs.length})
							</h2>
							<button className="text-xs font-semibold text-primary hover:underline">
								View all
							</button>
						</div>
						<div className="space-y-3">
							{loading ? (
								[1, 2].map((i) => (
									<div
										key={i}
										className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 animate-pulse h-32"
									></div>
								))
							) : sortedJobs.length > 0 ? (
								sortedJobs.map((job) => (
									<div
										key={job.id}
										onClick={() => navigate("/schedule")}
										className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 hover:shadow-glow transition-all cursor-pointer group"
									>
										<div className="flex justify-between items-start mb-2">
											<h3 className="font-bold text-gray-900 dark:text-white truncate pr-4 group-hover:text-primary transition-colors">
												{job.description}
											</h3>
											<span className="text-xs font-medium text-gray-400 whitespace-nowrap">
												{job._distance ? `${job._distance.toFixed(1)} mi` : ""}
											</span>
										</div>
										<div className="flex items-center gap-2 mb-3">
											<div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
												<span className="material-symbols-outlined text-[14px] text-primary filled">
													person
												</span>
											</div>
											<span className="text-sm text-gray-600 dark:text-gray-300">
												{job.customer?.name || "Client"}
											</span>
										</div>
										<div className="flex items-center gap-4">
											<div className="flex items-center gap-1">
												<span className="material-symbols-outlined text-sm text-gray-400">
													schedule
												</span>
												<span className="text-xs text-gray-500">
													{job.scheduled_at
														? new Date(job.scheduled_at).toLocaleDateString()
														: "Unscheduled"}
												</span>
											</div>
											<div className="flex items-center gap-1">
												<span className="material-symbols-outlined text-sm text-gray-400">
													payments
												</span>
												<span className="text-xs text-gray-500">
													{job.value ? `$${job.value.toFixed(2)}` : "-"}
												</span>
											</div>
										</div>
									</div>
								))
							) : (
								<p className="text-sm text-gray-500 text-center py-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
									No jobs found nearby.
								</p>
							)}
						</div>
					</div>

					<div>
						<div className="flex items-center justify-between mb-3 px-1">
							<h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
								Matching Customers ({sortedCustomers.length})
							</h2>
						</div>
						<div className="grid grid-cols-1 gap-3">
							{loading ? (
								[1, 2].map((i) => (
									<div
										key={i}
										className="h-20 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 animate-pulse"
									></div>
								))
							) : sortedCustomers.length > 0 ? (
								sortedCustomers.map((customer) => (
									<div
										key={customer.id}
										className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-soft hover:shadow-glow transition-all group cursor-pointer"
										onClick={() => navigate(`/clients/${customer.id}`)}
									>
										<div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-lg">
											{customer.name
												? customer.name.substring(0, 2).toUpperCase()
												: "NA"}
										</div>
										<div className="flex-1 min-w-0">
											<h4 className="font-bold text-gray-900 dark:text-white truncate group-hover:text-primary transition-colors">
												{customer.name}
											</h4>
											<p className="text-xs text-gray-500 dark:text-gray-400 truncate">
												{customer.street || ""}{customer.city ? `, ${customer.city}` : ""}
                                                {customer._distance ? ` • ${customer._distance.toFixed(1)} mi` : ""}
											</p>
										</div>
										<button
											className="w-10 h-10 rounded-full flex items-center justify-center text-primary bg-blue-50 dark:bg-blue-900/20 hover:bg-primary hover:text-white transition-all active:scale-95"
											onClick={(e) => {
												e.stopPropagation();
												navigate(`/chat/${customer.id}`);
											}}
										>
											<span className="material-symbols-outlined">chat</span>
										</button>
									</div>
								))
							) : (
								<p className="text-sm text-gray-500 text-center py-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
									No matching customers.
								</p>
							)}
						</div>
					</div>
				</div>
			</main>
		</div>
	);
};

export default ProximitySearchScreen;

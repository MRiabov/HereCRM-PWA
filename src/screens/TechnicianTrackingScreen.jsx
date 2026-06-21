import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	MapContainer,
	TileLayer,
	Marker,
	Popup,
	useMap,
	Polyline,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import Header from "../components/Header";

// Fix for default Leaflet icons in Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
	iconUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom Icons
const technicianIcon = new L.Icon({
	iconUrl:
		"https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

const jobIcon = new L.Icon({
	iconUrl:
		"https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

// Component to update map center based on jobs
const MapRecenter = ({ locations }) => {
	const map = useMap();
	useEffect(() => {
		if (locations.length > 0) {
			const bounds = L.latLngBounds(locations);
			map.fitBounds(bounds, { padding: [50, 50] });
		}
	}, [locations, map]);
	return null;
};

// Optimized Job Marker Component
const JobMarker = React.memo(({ job, icon, onClick, onNavigate }) => {
	const eventHandlers = React.useMemo(
		() => ({
			click: () => onClick(job.id),
		}),
		[job.id, onClick],
	);

	return (
		<Marker
			position={[job.lat, job.lng]}
			icon={icon}
			eventHandlers={eventHandlers}
		>
			<Popup>
				<div className="min-w-[180px] p-1">
					<h3 className="font-bold text-sm mb-1 text-gray-900">
						{job.description || "Job #" + job.id}
					</h3>
					<div className="text-xs text-gray-500 mb-3 space-y-1">
						<p className="flex items-center gap-1">
							<span className="material-icons-round text-[14px]">person</span>
							{job.customer?.name || "Unknown Customer"}
						</p>
						<p className="flex items-center gap-1">
							<span className="material-icons-round text-[14px]">schedule</span>
							{new Date(job.scheduled_at).toLocaleString([], {
								month: "short",
								day: "numeric",
								hour: "2-digit",
								minute: "2-digit",
							})}
						</p>
						{job.employee && (
							<p className="text-primary font-bold mt-1 bg-primary/10 px-2 py-0.5 rounded-md inline-block">
								Tech: {job.employee.name}
							</p>
						)}
					</div>
					<button
						onClick={() => onNavigate(`/jobs/${job.id}/edit`)}
						className="w-full bg-primary hover:bg-primary-dark text-white text-xs font-bold py-2 px-3 rounded-lg transition-all active:scale-95 flex items-center justify-center gap-2"
					>
						View Details
						<span className="material-icons-round text-sm">arrow_forward</span>
					</button>
				</div>
			</Popup>
		</Marker>
	);
});

const TechnicianTrackingScreen = () => {
	const navigate = useNavigate();
	const { employees, isSingleUserBusiness, isAtLeastManager, user } =
		useSettings();
	const [jobs, setJobs] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [locations, setLocations] = useState([]);

	// User Location & Heading State
	const [userLocation, setUserLocation] = useState(null);
	const [heading, setHeading] = useState(0);
	const [isCompassMode, setIsCompassMode] = useState(false);
	const [selectedEmployeeId, setSelectedEmployeeId] = useState("all");

	// Default fallback location (Dublin)
	const defaultLocation = [53.3498, -6.2603];
	const currentLocation = userLocation
		? [userLocation.lat, userLocation.lng]
		: defaultLocation;

	// Track User Location & Heading
	useEffect(() => {
		// Geolocation
		const geoId = navigator.geolocation.watchPosition(
			(pos) => {
				setUserLocation({
					lat: pos.coords.latitude,
					lng: pos.coords.longitude,
					accuracy: pos.coords.accuracy,
				});
			},
			(err) => console.warn("Geolocation error:", err),
			{ enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 },
		);

		// Compass / Device Orientation
		const handleOrientation = (e) => {
			if (e.webkitCompassHeading) {
				// iOS
				setHeading(e.webkitCompassHeading);
			} else if (e.alpha !== null) {
				// Android/Other (approximate)
				setHeading(360 - e.alpha);
			}
		};

		window.addEventListener("deviceorientation", handleOrientation);

		return () => {
			navigator.geolocation.clearWatch(geoId);
			window.removeEventListener("deviceorientation", handleOrientation);
		};
	}, []);

	const toggleCompassMode = () => {
		setIsCompassMode(!isCompassMode);
	};

	const handleLocateMe = () => {
		const map = mapRef.current;
		if (map && userLocation) {
			map.flyTo([userLocation.lat, userLocation.lng], 16, {
				animate: true,
				duration: 1.5,
			});
		}
	};

	// Ref to access map instance
	const mapRef = React.useRef(null);

	const handleJobClick = React.useCallback((jobId) => {
		console.log("Clicked job:", jobId);
	}, []);

	const handleNavigate = React.useCallback(
		(path) => {
			navigate(path);
		},
		[navigate],
	);

	const fetchJobs = async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await api.listJobs();
			// Backend returns List[JobListResponse], flatten it
			let jobList = Array.isArray(response)
				? response.flatMap((group) => group.jobs || [])
				: response.jobs || [];

			// If the user is an employee, only show jobs assigned to them
			if (!isAtLeastManager && user?.id) {
				jobList = jobList.filter(
					(job) => job.employee?.id === user.id || job.employee_id === user.id,
				);
			}

			// Sort jobs by scheduled_at
			jobList.sort((a, b) => {
				const dateA = new Date(a.scheduled_at || 0);
				const dateB = new Date(b.scheduled_at || 0);
				return dateA - dateB;
			});

			// Extract valid locations
			const processedJobs = jobList.map((job) => {
				let lat = job.latitude;
				let lng = job.longitude;

				// Fallback to parsing location string if coords are missing
				if (
					(lat === undefined ||
						lat === null ||
						lng === undefined ||
						lng === null) &&
					job.location
				) {
					const parts = job.location.split(",");
					if (parts.length === 2) {
						const parsedLat = parseFloat(parts[0].trim());
						const parsedLng = parseFloat(parts[1].trim());
						if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
							lat = parsedLat;
							lng = parsedLng;
						}
					}
				}
				return { ...job, lat, lng };
			});

			setJobs(processedJobs);

			// For map centering/bounds, only use jobs with valid coordinates
			const validLocations = processedJobs
				.filter((j) => j.lat !== undefined && j.lat !== null && !isNaN(j.lat))
				.map((j) => [j.lat, j.lng]);

			setLocations(validLocations);
		} catch (err) {
			console.error("Failed to fetch jobs:", err);
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchJobs();
	}, [user, isAtLeastManager]);

	return (
		<div className="flex-1 flex flex-col relative overflow-hidden h-full bg-background-light dark:bg-background-dark">
			{/* Floating Header for Filters */}
			<div className="absolute top-4 left-4 right-4 z-[1000] flex gap-3 pointer-events-none">
				<button
					onClick={() => navigate(-1)}
					className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl rounded-2xl shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 pointer-events-auto hover:scale-105 transition-transform"
				>
					<span className="material-icons-round">arrow_back</span>
				</button>

				{isAtLeastManager && !isSingleUserBusiness && (
					<div className="flex-1 relative group pointer-events-auto">
						<div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
							<span className="material-icons-round text-primary">group</span>
						</div>
						<select
							className="w-full h-12 pl-10 pr-10 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border-none rounded-2xl shadow-lg focus:ring-2 focus:ring-primary text-sm font-bold text-gray-800 dark:text-white transition-all appearance-none cursor-pointer hover:bg-white dark:hover:bg-surface-dark"
							value={selectedEmployeeId}
							onChange={(e) => {
								const val = e.target.value;
								setSelectedEmployeeId(val);
								if (val !== "all") {
									const emp = employees.find((p) => p.id.toString() === val);
									if (emp && emp.current_latitude && emp.current_longitude) {
										mapRef.current?.flyTo(
											[emp.current_latitude, emp.current_longitude],
											15,
											{ animate: true, duration: 1.5 },
										);
									}
								}
							}}
						>
							<option value="all">All Technicians ({employees.length})</option>
							{employees.map((emp) => (
								<option key={emp.id} value={emp.id}>
									{emp.name || `User #${emp.id}`}
								</option>
							))}
						</select>
						<div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
							<span className="material-icons-round text-gray-400">
								expand_more
							</span>
						</div>
					</div>
				)}
			</div>

			{/* Map Area */}
			<main className="flex-1 relative z-0 overflow-hidden bg-gray-100 dark:bg-gray-900">
				{loading && (
					<div className="absolute inset-0 z-[2000] flex items-center justify-center bg-white/50 dark:bg-black/50 backdrop-blur-sm">
						<LoadingState message="Tracking team members..." />
					</div>
				)}

				{error && !loading && (
					<div className="absolute inset-0 z-[2000] flex items-center justify-center bg-white dark:bg-surface-dark">
						<ErrorState message={error} onRetry={fetchJobs} />
					</div>
				)}
				<div
					className="w-full h-full transition-transform duration-500 ease-out will-change-transform"
					style={{
						transform: isCompassMode
							? `scale(1.3) rotate(-${heading}deg)`
							: "rotate(0deg)",
						transformOrigin: "center center",
					}}
				>
					<MapContainer
						center={currentLocation}
						zoom={13}
						style={{ height: "100%", width: "100%" }}
						zoomControl={false}
						ref={mapRef}
					>
						<TileLayer
							attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
							url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
						/>

						{/* Technician Markers (Team) */}
						{employees
							.filter(
								(emp) =>
									emp.id !== user?.id &&
									emp.current_latitude &&
									emp.current_longitude,
							)
							.filter(
								(emp) =>
									selectedEmployeeId === "all" ||
									selectedEmployeeId === emp.id.toString(),
							)
							.map((emp) => (
								<Marker
									key={emp.id}
									position={[emp.current_latitude, emp.current_longitude]}
									icon={technicianIcon}
								>
									<Popup>
										<div className="text-center p-2 min-w-[120px]">
											<div className="w-10 h-10 bg-gray-100 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-gray-600 border-2 border-white shadow-sm">
												{emp.name?.charAt(0) || "?"}
											</div>
											<h3 className="font-bold text-sm text-gray-900">
												{emp.name}
											</h3>
											<p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">
												{emp.role}
											</p>
											{emp.location_updated_at && (
												<p className="text-[9px] text-gray-400">
													Updated:{" "}
													{new Date(
														emp.location_updated_at,
													).toLocaleTimeString()}
												</p>
											)}
										</div>
									</Popup>
								</Marker>
							))}

						{/* Technician Marker (You) */}
						{(!userLocation ||
							selectedEmployeeId === "all" ||
							selectedEmployeeId === user?.id?.toString()) && (
							<Marker position={currentLocation} icon={technicianIcon}>
								<Popup>
									<div className="text-center p-2">
										<h3 className="font-bold text-gray-900">You are here</h3>
										{userLocation && (
											<p className="text-xs text-gray-500 mt-1">
												Accuracy: ±{Math.round(userLocation.accuracy)}m
											</p>
										)}
									</div>
								</Popup>
							</Marker>
						)}

						{/* Job Markers */}
						{jobs
							.filter(
								(job) =>
									selectedEmployeeId === "all" ||
									job.employee_id?.toString() === selectedEmployeeId ||
									job.employee?.id?.toString() === selectedEmployeeId,
							)
							.filter(
								(job) =>
									job.lat !== undefined &&
									job.lat !== null &&
									!isNaN(job.lat) &&
									job.lng !== undefined &&
									job.lng !== null &&
									!isNaN(job.lng),
							)
							.map((job) => (
								<JobMarker
									key={job.id}
									job={job}
									icon={jobIcon}
									onClick={handleJobClick}
									onNavigate={handleNavigate}
								/>
							))}

						{/* Route Line */}
						{locations.length > 0 && (
							<Polyline
								positions={[currentLocation, ...locations]}
								pathOptions={{
									color: "#3b82f6", // Blue-500
									dashArray: "10, 10",
									opacity: 0.6,
									weight: 4,
									lineCap: "round",
								}}
							/>
						)}

						{locations.length > 0 && (
							<MapRecenter locations={[...locations, currentLocation]} />
						)}
					</MapContainer>
				</div>

				{/* Map Controls */}
				<div className="absolute bottom-32 right-4 flex flex-col gap-3 z-[400]">
					<button
						onClick={handleLocateMe}
						className={`w-12 h-12 ${userLocation ? "text-primary" : "text-gray-600"} bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center dark:text-gray-300 hover:bg-white hover:scale-105 transition-all`}
						title="Locate Me"
					>
						<span className="material-icons-round">my_location</span>
					</button>

					<button
						onClick={toggleCompassMode}
						className={`w-12 h-12 ${isCompassMode ? "text-primary rotate-180" : "text-gray-600"} bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center dark:text-gray-300 hover:bg-white hover:scale-105 transition-all duration-300`}
						title="Compass Mode (Twist Map)"
					>
						<span
							className="material-icons-round"
							style={{
								transform: `rotate(${isCompassMode ? 0 : -heading}deg)`,
								transition: "transform 0.3s",
							}}
						>
							explore
						</span>
					</button>

					<button className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white hover:scale-105 transition-all">
						<span className="material-icons-round">layers</span>
					</button>
				</div>
			</main>
		</div>
	);
};

export default TechnicianTrackingScreen;

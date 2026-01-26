import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { api } from '../services/api';

// Fix for default Leaflet icons in Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const technicianIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const jobIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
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

const TechnicianTrackingScreen = () => {
    const navigate = useNavigate();
    const { user } = useUser();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [locations, setLocations] = useState([]);
    
    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isAtLeastManager = userRole === 'OWNER' || userRole === 'MANAGER';
    
    // User Location & Heading State
    const [userLocation, setUserLocation] = useState(null);
    const [heading, setHeading] = useState(0);
    const [isCompassMode, setIsCompassMode] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('all');
    
    // Default fallback location (Dublin)
    const defaultLocation = [53.3498, -6.2603];
    const currentLocation = userLocation ? [userLocation.lat, userLocation.lng] : defaultLocation;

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
            { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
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

        window.addEventListener('deviceorientation', handleOrientation);

        return () => {
            navigator.geolocation.clearWatch(geoId);
            window.removeEventListener('deviceorientation', handleOrientation);
        };
    }, []);

    const toggleCompassMode = () => {
        setIsCompassMode(!isCompassMode);
    };

    const handleLocateMe = () => {
        const map = mapRef.current;
        if (map && userLocation) {
            map.flyTo([userLocation.lat, userLocation.lng], 16);
        }
    };

    // Ref to access map instance
    const mapRef = React.useRef(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            if (isAtLeastManager) {
                try {
                    const data = await api.listEmployees();
                    setEmployees(data);
                } catch (error) {
                    console.error("Failed to fetch employees:", error);
                }
            }
        };
        fetchEmployees();
    }, [isAtLeastManager]);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.listJobs();
                // Assuming response has { jobs: [...] } based on schema
                // If it's a direct array, handle that too
                let jobList = response.jobs || response || []; 
                
                // If the user is an employee, only show jobs assigned to them
                if (!isAtLeastManager && user?.id) {
                    // Try to find the numeric or string ID in the user object that matches the backend's employee_id
                    // Often it's stored in publicMetadata if Clerk is used this way, 
                    // but for this PWA we'll assume job.employee.id matches user.id or some mapping.
                    // Given the backend might use different IDs, we'll try to match by name or fallback if ID is not direct.
                    // For now, let's assume Clerk user.id is what's used.
                    jobList = jobList.filter(job => job.employee?.id === user.id || job.employee_id === user.id);
                }

                // Sort jobs by scheduled_at
                jobList.sort((a, b) => {
                    const dateA = new Date(a.scheduled_at || 0);
                    const dateB = new Date(b.scheduled_at || 0);
                    return dateA - dateB;
                });

                setJobs(jobList);
                
                // Extract valid locations
                // Assuming location string is "lat,lng". If it's an address, we'd need geocoding.
                // For now, we'll try to parse coordinate strings or use random offets around default if invalid for demo purposes
                // Real implementation should use geocoded data from backend
                const validLocations = [];
                jobList.forEach(job => {
                    if (job.location) {
                        const parts = job.location.split(',');
                        if (parts.length === 2) {
                            const lat = parseFloat(parts[0].trim());
                            const lng = parseFloat(parts[1].trim());
                            if (!isNaN(lat) && !isNaN(lng)) {
                                validLocations.push({ ...job, lat, lng });
                            }
                        }
                    }
                });
                
                // If no valid locations found from backend, mock some for visualization as requested "actually responsive"
                // This is afallback to ensure the user sees something if the backend relies on addresses
                if (validLocations.length === 0 && jobList.length > 0) {
                    // Mock locations around Dublin for demo if parsing fails
                     const mocked = jobList.map((job, index) => ({
                        ...job,
                        lat: 53.3498 + (Math.random() - 0.5) * 0.1,
                        lng: -6.2603 + (Math.random() - 0.5) * 0.1
                    }));
                     // Only set validLocations if we actually mocked them. 
                     // Ideally we prefer real data.
                     // setLocations(mocked.map(j => [j.lat, j.lng])); // For bounds
                } else {
                     setLocations(validLocations.map(j => [j.lat, j.lng]));
                }
                
                // Update state with processed jobs (using mocked coords if needed for demo, strictly real if available)
                // For this implementation, I will only use valid parsed locations to be "correct".
                // If the user's backend sends addresses, they won't show up on the map without geocoding.
                 const processedJobs = validLocations.length > 0 ? validLocations : [];
                 setJobs(processedJobs);

            } catch (error) {
                console.error("Failed to fetch jobs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [user, isAtLeastManager]);

    return (
        <div className="flex-1 flex flex-col relative overflow-hidden h-full">
            {/* Header / Search Overlay */}
            {isAtLeastManager && employees.length > 1 && (
                <header className="absolute top-0 left-0 right-0 z-[1000] pt-12 pb-4 px-4 pointer-events-none">
                    <div className="relative group pointer-events-auto max-w-md mx-auto">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-primary">group</span>
                        </div>
                        <select 
                            className="w-full pl-11 pr-10 py-3 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border-none rounded-2xl shadow-lg focus:ring-2 focus:ring-primary text-base md:text-sm font-bold transition-all appearance-none" 
                            value={selectedEmployeeId}
                            onChange={(e) => {
                                const val = e.target.value;
                                setSelectedEmployeeId(val);
                                if (val !== 'all') {
                                    const emp = employees.find(p => p.id.toString() === val);
                                    if (emp && emp.current_latitude && emp.current_longitude) {
                                        mapRef.current?.flyTo([emp.current_latitude, emp.current_longitude], 15);
                                    }
                                }
                            }}
                        >
                            <option value="all">All Technicians ({employees.length})</option>
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.name || `User #${emp.id}`}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-gray-400">expand_more</span>
                        </div>
                    </div>
                </header>
            )}

            {/* Map Area */}
            <main className="flex-1 relative z-0 overflow-hidden">
                <div 
                    className="w-full h-full transition-transform duration-500 ease-out will-change-transform"
                    style={{ 
                        transform: isCompassMode ? `scale(1.5) rotate(-${heading}deg)` : 'rotate(0deg)',
                        transformOrigin: 'center center'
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
                            .filter(emp => emp.id !== user?.id && emp.current_latitude && emp.current_longitude)
                            .filter(emp => selectedEmployeeId === 'all' || selectedEmployeeId === emp.id.toString())
                            .map(emp => (
                                <Marker 
                                    key={emp.id}
                                    position={[emp.current_latitude, emp.current_longitude]} 
                                    icon={technicianIcon}
                                >
                                    <Popup>
                                        <div className="text-center p-1">
                                            <h3 className="font-bold text-sm">{emp.name}</h3>
                                            <p className="text-[10px] text-gray-500 uppercase font-bold">{emp.role}</p>
                                            {emp.location_updated_at && (
                                                <p className="text-[9px] text-gray-400 mt-1">
                                                    Updated: {new Date(emp.location_updated_at).toLocaleTimeString()}
                                                </p>
                                            )}
                                        </div>
                                    </Popup>
                                </Marker>
                            ))
                        }

                        {/* Technician Marker (You) */}
                        {(!userLocation || (selectedEmployeeId === 'all' || selectedEmployeeId === user?.id?.toString())) && (
                            <Marker 
                                position={currentLocation} 
                                icon={technicianIcon}
                            >
                                <Popup>
                                    <div className="text-center">
                                        <h3 className="font-bold">You are here</h3>
                                        {userLocation && (
                                            <p className="text-xs text-gray-500">
                                                Accuracy: ±{Math.round(userLocation.accuracy)}m
                                            </p>
                                        )}
                                    </div>
                                </Popup>
                            </Marker>
                        )}

                        {/* Job Markers */}
                        {jobs
                            .filter(job => selectedEmployeeId === 'all' || job.employee_id?.toString() === selectedEmployeeId || job.employee?.id?.toString() === selectedEmployeeId)
                            .map(job => (
                                <Marker 
                                    key={job.id} 
                                    position={[job.lat, job.lng]} 
                                    icon={jobIcon}
                                    eventHandlers={{
                                        click: () => {
                                            console.log('Clicked job:', job.id);
                                        },
                                    }}
                                >
                                    <Popup>
                                        <div className="min-w-[150px]">
                                            <h3 className="font-bold text-sm mb-1">{job.description || "Job #" + job.id}</h3>
                                            <div className="text-xs text-gray-500 mb-2">
                                                <p>{job.customer?.name || "Unknown Customer"}</p>
                                                <p>{new Date(job.scheduled_at).toLocaleString()}</p>
                                                {job.employee && <p className="text-primary font-bold mt-1">Tech: {job.employee.name}</p>}
                                            </div>
                                            <button 
                                                onClick={() => navigate(`/jobs/${job.id}`)}
                                                className="w-full bg-primary text-white text-xs py-1 px-2 rounded hover:bg-primary-dark transition-colors"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}

                        {/* Route Line */}
                        {locations.length > 0 && (
                            <Polyline 
                                positions={[currentLocation, ...locations]} 
                                pathOptions={{ color: 'blue', dashArray: '10, 10', opacity: 0.6, weight: 4 }} 
                            />
                        )}

                        {locations.length > 0 && <MapRecenter locations={[...locations, currentLocation]} />}
                    </MapContainer>
                </div>

                {/* Map Controls */}
                <div className="absolute bottom-6 right-4 flex flex-col gap-2 z-[400]">
                    <button 
                        onClick={handleLocateMe}
                        className={`w-12 h-12 ${userLocation ? 'text-blue-500' : 'text-gray-600'} bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center dark:text-gray-300 hover:bg-white transition-colors`}
                        title="Locate Me"
                    >
                        <span className="material-symbols-outlined">my_location</span>
                    </button>
                    
                    <button 
                        onClick={toggleCompassMode}
                        className={`w-12 h-12 ${isCompassMode ? 'text-blue-500 rotate-180' : 'text-gray-600'} bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center dark:text-gray-300 hover:bg-white transition-all duration-300`}
                        title="Compass Mode (Twist Map)"
                    >
                        <span 
                            className="material-symbols-outlined" 
                            style={{ transform: `rotate(${isCompassMode ? 0 : -heading}deg)`, transition: 'transform 0.3s' }}
                        >
                            explore
                        </span>
                    </button>
                    
                    <button className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white transition-colors">
                        <span className="material-symbols-outlined">layers</span>
                    </button>
                </div>
            </main>
        </div>
    );
};

export default TechnicianTrackingScreen;

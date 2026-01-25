import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [locations, setLocations] = useState([]);
    // Mock technician location (Dublin center as default if no data)
    const [technicianLocation] = useState([53.3498, -6.2603]); 

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.listJobs();
                // Assuming response has { jobs: [...] } based on schema
                // If it's a direct array, handle that too
                const jobList = response.jobs || response || []; 
                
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
    }, []);

    return (
        <div className="flex-1 flex flex-col relative overflow-hidden h-full">
            {/* Header / Search Overlay */}
            <header className="absolute top-0 left-0 right-0 z-[1000] pt-12 pb-4 px-4 pointer-events-none">
                <div className="relative group pointer-events-auto">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-gray-400">search</span>
                    </div>
                    <input 
                        className="w-full pl-11 pr-4 py-3 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border-none rounded-2xl shadow-lg focus:ring-2 focus:ring-primary text-sm font-medium transition-all" 
                        placeholder="Locate technician..." 
                        type="text"
                    />
                </div>
            </header>

            {/* Map Area */}
            <main className="flex-1 relative z-0">
                <MapContainer 
                    center={technicianLocation} 
                    zoom={13} 
                    style={{ height: "100%", width: "100%" }}
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {/* Technician Marker */}
                    <Marker position={technicianLocation} icon={technicianIcon}>
                        <Popup>
                            <div className="text-center">
                                <h3 className="font-bold">Technician (You)</h3>
                                <p>Status: Available</p>
                            </div>
                        </Popup>
                    </Marker>

                    {/* Job Markers */}
                    {jobs.map(job => (
                        <Marker 
                            key={job.id} 
                            position={[job.lat, job.lng]} 
                            icon={jobIcon}
                            eventHandlers={{
                                click: () => {
                                    // Could navigate to job details or show larger popup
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
                            positions={[technicianLocation, ...locations]} 
                            pathOptions={{ color: 'blue', dashArray: '10, 10', opacity: 0.6, weight: 4 }} 
                        />
                    )}

                    {locations.length > 0 && <MapRecenter locations={[...locations, technicianLocation]} />}
                </MapContainer>

                {/* Map Controls */}
                <div className="absolute bottom-6 right-4 flex flex-col gap-2 z-[400]">
                    <button className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white transition-colors">
                        <span className="material-symbols-outlined">my_location</span>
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

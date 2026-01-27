import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import Header from '../components/Header';
import { api } from '../services/api';

// Fix for default Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const routeColors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#ca8a04', '#7c3aed', '#4b5563', '#111827'];

const empIcons = [
  'blue', 'red', 'green', 'orange', 'yellow', 'violet', 'grey', 'black'
].map(color => new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
}));

const MapRecenter = ({ bounds }) => {
    const map = useMap();
    useEffect(() => {
        if (bounds && bounds.length > 0) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [bounds, map]);
    return null;
};

const RoutePreviewScreen = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPreview();
  }, []);

  const fetchPreview = async () => {
    setLoading(true);
    setError(null);
    try {
      const previewData = await api.getAutoroutePreview();
      setData(previewData);
    } catch (err) {
      console.error("Failed to fetch route preview:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      const result = await api.applyAutoroute();
      alert(result.message || "Schedule applied successfully!");
      navigate('/dispatch');
    } catch (err) {
      console.error("Failed to apply schedule:", err);
      alert("Error: " + err.message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
        <Header title="Route Preview" backButton={true} />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-gray-500 font-medium">Calculating optimal routes...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
        <Header title="Route Preview" backButton={true} />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <span className="material-symbols-outlined text-6xl text-red-500 mb-4">error_outline</span>
          <h2 className="text-xl font-bold mb-2">Optimization Failed</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button 
            onClick={fetchPreview}
            className="px-6 py-2 bg-primary text-white font-bold rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const allRouteLocations = data.routes.flatMap(route => 
    route.steps
      .filter(s => s.job.latitude && s.job.longitude)
      .map(s => [s.job.latitude, s.job.longitude])
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <Header 
        title="Route Preview" 
        subtitle={`Optimized for ${new Date(data.date).toLocaleDateString()}`}
        backButton={true}
        rightAction={
          <button 
            onClick={fetchPreview}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <span className="material-symbols-outlined text-xl">refresh</span>
          </button>
        }
      />

      {/* Map Section */}
      <div className="relative flex-1 min-h-[350px] bg-gray-200 dark:bg-slate-900 overflow-hidden">
        <MapContainer 
          center={allRouteLocations[0] || [53.3498, -6.2603]} 
          zoom={13} 
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {data.routes.map((route, rIdx) => {
            const positions = route.steps
              .filter(s => s.job.latitude && s.job.longitude)
              .map(s => [s.job.latitude, s.job.longitude]);
            
            const icon = empIcons[rIdx % empIcons.length];

            return (
              <React.Fragment key={route.employee_id}>
                {positions.length > 0 && (
                  <Polyline 
                    positions={positions} 
                    pathOptions={{ color: routeColors[rIdx % routeColors.length], weight: 4, opacity: 0.6 }} 
                  />
                )}
                {route.steps.map((step, sIdx) => (
                  step.job.latitude && (
                    <Marker 
                      key={step.job_id} 
                      position={[step.job.latitude, step.job.longitude]} 
                      icon={icon}
                    >
                      <Popup>
                        <div className="text-xs">
                          <p className="font-bold">{step.job.customer?.name}</p>
                          <p>{step.job.description}</p>
                          <p className="text-primary font-bold">{new Date(step.arrival_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>
                      </Popup>
                    </Marker>
                  )
                ))}
              </React.Fragment>
            );
          })}
          
          {allRouteLocations.length > 0 && <MapRecenter bounds={allRouteLocations} />}
        </MapContainer>

        <div className="absolute top-6 left-6 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 flex items-center gap-2 z-[1000]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-tight">Optimization Active</span>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white dark:bg-surface-dark rounded-t-[2.5rem] -mt-10 relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] border-t border-gray-100 dark:border-gray-800 px-6 pt-2 pb-10">
        <div className="flex justify-center py-3">
          <div className="w-10 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>
        
        <div className="mt-4 overflow-y-auto max-h-[40vh] no-scrollbar">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Route Summary</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 dark:bg-primary/10 p-4 rounded-2xl border border-blue-100 dark:border-primary/20">
              <div className="flex items-center gap-2 text-primary mb-1">
                <span className="material-symbols-outlined text-xl">speed</span>
                <span className="text-xs font-bold uppercase tracking-wider">Total Duration</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {(data.metrics.total_duration / 3600).toFixed(1)}
                </span>
                <span className="text-sm font-medium text-gray-500">hrs</span>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <span className="material-symbols-outlined text-xl">distance</span>
                <span className="text-xs font-bold uppercase tracking-wider">Total Dist.</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {(data.metrics.total_distance / 1000).toFixed(1)}
                </span>
                <span className="text-sm font-medium text-gray-500">km</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between px-2">
                <span className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-widest">Jobs Assigned</span>
                <span className="bg-primary text-white text-xs px-2 py-1 rounded-full font-bold">{data.metrics.jobs_assigned}</span>
            </div>
            
            {data.unassigned_jobs.length > 0 && (
              <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-xl border border-red-100 dark:border-red-900/20">
                <div className="flex items-center gap-2 text-red-500 mb-1">
                    <span className="material-symbols-outlined text-lg">warning</span>
                    <span className="text-xs font-bold uppercase">Unassigned Jobs ({data.metrics.unassigned_count})</span>
                </div>
                <ul className="text-xs text-red-600 dark:text-red-400 list-disc list-inside">
                    {data.unassigned_jobs.map(j => (
                        <li key={j.id} className="truncate">{j.customer?.name}: {j.description}</li>
                    ))}
                </ul>
              </div>
            )}
          </div>

          <button 
            onClick={handleApply}
            disabled={applying || data.metrics.jobs_assigned === 0}
            className={`w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 px-6 rounded-2xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${applying ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {applying ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <span className="material-symbols-outlined">route</span>
            )}
            {applying ? 'Applying...' : 'Apply Optimized Schedule'}
          </button>
          
          <button 
            onClick={() => navigate(-1)}
            className="w-full mt-3 py-3 text-gray-500 dark:text-gray-400 font-semibold text-sm hover:text-gray-700 dark:hover:text-white transition-colors"
          >
            Dismiss and keep current
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoutePreviewScreen;

import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoutePreviewScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 text-primary focus:outline-none"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Route Preview</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Auto-optimized for Tuesday</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
            <span className="material-symbols-outlined text-xl">refresh</span>
          </button>
        </div>
      </header>

      {/* Map Section */}
      <div className="relative flex-1 min-h-[350px] bg-gray-200 dark:bg-slate-900 overflow-hidden">
        {/* Custom Grid Map Background */}
        <div className="absolute inset-0 opacity-50 dark:opacity-20 pointer-events-none" 
             style={{
               backgroundImage: `
                 radial-gradient(#d1d5db 1px, transparent 1px),
                 linear-gradient(to right, #e2e8f0 1px, transparent 1px),
                 linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
               `,
               backgroundSize: '20px 20px, 40px 40px, 40px 40px'
             }}>
        </div>

        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500">
          <path 
            className="opacity-30" 
            d="M 80 120 L 220 180 L 150 320 L 280 400" 
            fill="none" 
            stroke="#0066FF" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="4"
          />
          <path 
            className="stroke-[3] stroke-[#0066FF] fill-none" 
            d="M 80 120 L 220 180 L 150 320 L 280 400" 
            strokeDasharray="8"
            strokeLinecap="round"
          />
          <g transform="translate(80, 120)">
            <circle className="shadow-lg" fill="#0066FF" r="16" />
            <text fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" x="0" y="5">1</text>
          </g>
          <g transform="translate(220, 180)">
            <circle fill="#0066FF" r="16" />
            <text fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" x="0" y="5">2</text>
          </g>
          <g transform="translate(150, 320)">
            <circle fill="#0066FF" r="16" />
            <text fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" x="0" y="5">3</text>
          </g>
          <g transform="translate(280, 400)">
            <circle fill="#0066FF" r="16" />
            <text fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" x="0" y="5">4</text>
          </g>
        </svg>

        <div className="absolute top-6 left-6 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-tight">Optimization Active</span>
        </div>
        
        <button className="absolute bottom-6 right-6 w-12 h-12 bg-white dark:bg-surface-dark rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined">my_location</span>
        </button>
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
                <span className="text-xs font-bold uppercase tracking-wider">Time Saved</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">42</span>
                <span className="text-sm font-medium text-gray-500">mins</span>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <span className="material-symbols-outlined text-xl">distance</span>
                <span className="text-xs font-bold uppercase tracking-wider">Total Dist.</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">18.4</span>
                <span className="text-sm font-medium text-gray-500">miles</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">1</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white">AC Maintenance</p>
                <p className="text-xs text-gray-500">9:00 AM • Alice Smith</p>
              </div>
              <span className="text-[10px] font-bold text-gray-400">START</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">2</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white">Furnace Repair</p>
                <p className="text-xs text-gray-500">10:45 AM • Bob Jones</p>
              </div>
              <span className="text-[10px] font-bold text-green-500">▲ 15m faster</span>
            </div>
          </div>

          <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 px-6 rounded-2xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-3 transition-all transform active:scale-[0.98]">
            <span className="material-symbols-outlined">route</span>
            Apply Optimized Schedule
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

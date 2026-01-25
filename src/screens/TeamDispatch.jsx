import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';

const TeamDispatch = () => {
  const navigate = useNavigate();
  const [selectedSegment, setSelectedSegment] = useState(null);

  return (
    <div className="flex flex-col h-full">
      <Header 
        title="Team Dispatch" 
        subtitle="8 Technicians Active" 
        icon="group"
        rightAction={
            <div className="flex items-center gap-1">
                <button 
                  onClick={() => navigate('/dispatch/map')}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                >
                  <span className="material-symbols-outlined">map</span>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                  <span className="material-symbols-outlined">tune</span>
                </button>
            </div>
        }
      />

      <main className="flex-1 overflow-y-auto no-scrollbar pb-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Today, June 12</span>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[10px] font-bold text-status-job uppercase">
              <div className="status-dot bg-status-job"></div> Job
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-status-travel uppercase">
              <div className="status-dot bg-status-travel"></div> Travel
            </span>
          </div>
        </div>

        <div className="space-y-4 px-4">
          {/* Marcus Chen */}
          <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img alt="Marcus Chen" className="w-10 h-10 rounded-full border border-gray-100 dark:border-gray-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkgyxqKOo1Jxx2gnkHlgTRQ6e60w7JgGmRHSq88ij6aUDaL7vN0WZbKmW8MeXjVRkAEuyqZvCNCrIJpq2t6zNM1uaWIiz0cegEu-qr91t_LaQPdxSXihA9GAVwi2_lED45jDqKFM-YFXxfHVNe8aY_I9Tw-4YWfPgYkpWMGAVEA5r6MAAh3hR7p7BPDpfvqBHeh2S8sv8kZ6JF1xyWzYWYZ9aW7OrTWa1cpc4M4oomfEh2v6Eqx8KmA-Qp5WtsIv--0-ne-dTS2G-v"/>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-status-job border-2 border-white dark:border-surface-dark rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Marcus Chen</h3>
                  <p className="text-[11px] text-status-job font-bold uppercase tracking-wider">On Job · AC Repair</p>
                </div>
              </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => navigate('/schedule')}
                    className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                  </button>
                  <button 
                    onClick={() => navigate('/route-preview')}
                    className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">map</span>
                  </button>
                </div>
            </div>
            <div className="relative h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full flex overflow-hidden">
              <div 
                onClick={() => setSelectedSegment({
                  type: 'job',
                  client: 'Margaret Ann',
                  address: '123 Oak Street, Brooklyn, NY 11201',
                  jobType: 'AC Repair',
                  time: '8:00 AM - 9:30 AM'
                })}
                className="h-full bg-status-job w-[20%] cursor-pointer hover:opacity-80 transition-opacity"
              ></div>
              <div 
                onClick={() => setSelectedSegment({
                  type: 'travel',
                  distance: '3.2 miles',
                  duration: '12 minutes',
                  from: '123 Oak Street',
                  to: '456 Maple Avenue'
                })}
                className="h-full bg-status-travel w-[10%] border-l border-white/20 cursor-pointer hover:opacity-80 transition-opacity"
              ></div>
              <div 
                onClick={() => setSelectedSegment({
                  type: 'job',
                  client: 'Robert Johnson',
                  address: '456 Maple Avenue, Brooklyn, NY 11215',
                  jobType: 'AC Maintenance',
                  time: '9:45 AM - 1:15 PM'
                })}
                className="h-full bg-status-job w-[40%] border-l border-white/20 cursor-pointer hover:opacity-80 transition-opacity"
              ></div>
              <div 
                onClick={() => setSelectedSegment({
                  type: 'waiting',
                  duration: '2 hours 30 minutes',
                  reason: 'Scheduled break and lunch'
                })}
                className="h-full bg-gray-300 dark:bg-gray-600 w-[30%] border-l border-white/20 cursor-pointer hover:opacity-80 transition-opacity"
              ></div>
            </div>
            <div className="flex justify-between mt-2 px-0.5">
              <span className="text-[9px] text-gray-400 font-medium">8 AM</span>
              <span className="text-[9px] text-gray-400 font-medium">12 PM</span>
              <span className="text-[9px] text-gray-400 font-medium">4 PM</span>
            </div>
          </div>

          {/* Sarah Jenkins */}
          <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img alt="Sarah Jenkins" className="w-10 h-10 rounded-full border border-gray-100 dark:border-gray-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0_6LNZLNNPxnl82z_Tk2s04v7B-EPpyhHNV5u2zZOZIuHYwMVaDpfd2F51DAIh4t4BPJT-X4VrYJ4Gp9uNkgM6jnsA36yja9MhcrXdh8jQFGwjywzlhiZ-3TPMcFZzy-8Uku_8kt5Ejbs1hW1_NpBttjEOGmvN9vaPM1fcwNToSNBLTHk1QZMXFH3B30IfjEx01AO6w3Au57uCrhdbWlSCIs8C-OtV-85OatRG5y2X0f-bn9Ci-njMYshUnIcMiPjxo_r_FOV_cgF"/>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-status-travel border-2 border-white dark:border-surface-dark rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Sarah Jenkins</h3>
                  <p className="text-[11px] text-status-travel font-bold uppercase tracking-wider">Traveling · 12 min ETA</p>
                </div>
              </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => navigate('/schedule')}
                    className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                  </button>
                  <button 
                    onClick={() => navigate('/route-preview')}
                    className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">map</span>
                  </button>
                </div>
            </div>
            <div className="relative h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full flex overflow-hidden">
              <div className="h-full bg-status-job w-[30%]"></div>
              <div className="h-full bg-status-travel w-[15%] border-l border-white/20"></div>
              <div className="h-full bg-gray-300 dark:bg-gray-600 w-[55%] border-l border-white/20"></div>
            </div>
            <div className="flex justify-between mt-2 px-0.5">
              <span className="text-[9px] text-gray-400 font-medium">8 AM</span>
              <span className="text-[9px] text-gray-400 font-medium">12 PM</span>
              <span className="text-[9px] text-gray-400 font-medium">4 PM</span>
            </div>
          </div>

          {/* Dave Miller */}
          <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img alt="Dave Miller" className="w-10 h-10 rounded-full border border-gray-100 dark:border-gray-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ2nGypVqWeJkdF0ExMp3f9Lr1rdPvhzbiSsXauYpYZrnEKr1cDE4DN6__GO9u715UgAZ6HURqnuGdU98E67pJsZDaM-9XGOujw_KBg8MltwdNdfNAyuk-1a0RWgn2pOx_MKJ-5nj9xNNppgwuGpHwI7nXpwlK2cXYMtFTY7QFilmnQX1yqGmprxxfAUiSY3rXdb6SYCp9CsSmqaQWKFNwTev4pDFFfuBlcN8kuDsoikg6Ik3JoiMOkDc9Gc-zH7n_ub6RJ2LwHfgG"/>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-status-idle border-2 border-white dark:border-surface-dark rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Dave Miller</h3>
                  <p className="text-[11px] text-status-idle font-bold uppercase tracking-wider">Idle · Finished last job 2h ago</p>
                </div>
              </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => navigate('/schedule')}
                    className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                  </button>
                  <button 
                    onClick={() => navigate('/route-preview')}
                    className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">map</span>
                  </button>
                </div>
            </div>
            <div className="relative h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full flex overflow-hidden">
              <div className="h-full bg-status-job w-[15%]"></div>
              <div className="h-full bg-status-travel w-[5%] border-l border-white/20"></div>
              <div className="h-full bg-status-job w-[25%] border-l border-white/20"></div>
              <div className="h-full bg-gray-300 dark:bg-gray-600 w-[55%] border-l border-white/20"></div>
            </div>
            <div className="flex justify-between mt-2 px-0.5">
              <span className="text-[9px] text-gray-400 font-medium">8 AM</span>
              <span className="text-[9px] text-gray-400 font-medium">12 PM</span>
              <span className="text-[9px] text-gray-400 font-medium">4 PM</span>
            </div>
          </div>

          {/* Unassigned Jobs */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-surface-light dark:bg-surface-dark rounded-t-2xl">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm text-gray-900 dark:text-white uppercase tracking-tight">Unassigned Jobs</h2>
                <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">3</span>
              </div>
              <button 
                onClick={() => navigate('/jobs/new')}
                className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </button>
            </div>
            <div className="overflow-x-auto no-scrollbar flex gap-3 p-4">
              <div className="min-w-[160px] bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col gap-2 relative group cursor-grab active:cursor-grabbing">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-primary uppercase">Plumbing</span>
                  <span className="text-[9px] text-gray-400">1.5h</span>
                </div>
                <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-1">Broken Pipe - Suite 204</p>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] text-gray-400">location_on</span>
                  <span className="text-[10px] text-gray-500 truncate">Brooklyn</span>
                </div>
              </div>

              <div className="min-w-[160px] bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col gap-2 cursor-grab">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-orange-500 uppercase">Emergency</span>
                  <span className="text-[9px] text-gray-400">45m</span>
                </div>
                <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-1">Gas Leak Check</p>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] text-gray-400">location_on</span>
                  <span className="text-[10px] text-gray-500 truncate">Manhattan</span>
                </div>
              </div>

              <div className="min-w-[160px] bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col gap-2 cursor-grab">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-primary uppercase">HVAC</span>
                  <span className="text-[9px] text-gray-400">2h</span>
                </div>
                <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-1">Filter Change x12</p>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] text-gray-400">location_on</span>
                  <span className="text-[10px] text-gray-500 truncate">Queens</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal for segment details */}
      {selectedSegment && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedSegment(null)}
        >
          <div 
            className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl max-w-sm w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedSegment.type === 'job' && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Job Details</h3>
                  <button 
                    onClick={() => setSelectedSegment(null)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="material-symbols-outlined text-gray-500">close</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-1">Client</p>
                    <p className="text-base font-bold text-gray-900 dark:text-white">{selectedSegment.client}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-1">Job Type</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.jobType}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-1">Address</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.address}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-1">Time</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.time}</p>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setSelectedSegment(null);
                      navigate('/jobs/new');
                    }}
                    className="w-full bg-status-job hover:bg-status-job/90 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">visibility</span>
                    View Job
                  </button>
                </div>
              </>
            )}
            
            {selectedSegment.type === 'travel' && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Travel Details</h3>
                  <button 
                    onClick={() => setSelectedSegment(null)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="material-symbols-outlined text-gray-500">close</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-status-travel/10 rounded-xl">
                    <span className="material-symbols-outlined text-3xl text-status-travel">directions_car</span>
                    <div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedSegment.duration}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{selectedSegment.distance}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-2">Route</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-status-job text-sm mt-0.5">location_on</span>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.from}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-status-job text-sm mt-0.5">location_on</span>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.to}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
            
            {selectedSegment.type === 'waiting' && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Waiting Time</h3>
                  <button 
                    onClick={() => setSelectedSegment(null)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="material-symbols-outlined text-gray-500">close</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                    <span className="material-symbols-outlined text-3xl text-gray-500">schedule</span>
                    <div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedSegment.duration}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Idle time</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold mb-1">Reason</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{selectedSegment.reason}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamDispatch;

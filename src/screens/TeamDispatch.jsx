import React from 'react';

const TeamDispatch = () => {
  return (
    <div className="flex flex-col h-full">
      <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-glow">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Team Dispatch</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">8 Technicians Active</p>
          </div>
        </div>
        {/* Theme toggle is handled globally, so we can use this button for filters or other actions as per design */}
        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined">tune</span>
        </button>
      </header>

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
              <button className="text-gray-400"><span className="material-symbols-outlined text-xl">more_vert</span></button>
            </div>
            <div className="relative h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full flex overflow-hidden">
              <div className="h-full bg-status-job w-[20%]"></div>
              <div className="h-full bg-status-travel w-[10%] border-l border-white/20"></div>
              <div className="h-full bg-status-job w-[40%] border-l border-white/20"></div>
              <div className="h-full bg-gray-300 dark:bg-gray-600 w-[30%] border-l border-white/20"></div>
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
              <button className="text-gray-400"><span className="material-symbols-outlined text-xl">more_vert</span></button>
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
              <button className="text-gray-400"><span className="material-symbols-outlined text-xl">more_vert</span></button>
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
        </div>
      </main>

      <section className="absolute bottom-20 w-full z-20">
        <div className="mx-4 bg-surface-light dark:bg-surface-dark rounded-t-2xl shadow-2xl border-t border-x border-gray-200 dark:border-gray-800 flex flex-col max-h-[220px]">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-surface-light dark:bg-surface-dark rounded-t-2xl">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-gray-900 dark:text-white uppercase tracking-tight">Unassigned Jobs</h2>
              <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">3</span>
            </div>
            <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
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
      </section>
    </div>
  );
};

export default TeamDispatch;

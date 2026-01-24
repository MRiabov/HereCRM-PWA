const { useState, useEffect, useRef } = React;
const { createRoot } = ReactDOM;
const { MemoryRouter, Routes, Route, Link, useNavigate, useLocation } = ReactRouterDOM;

// --- Shared Components ---

const NavLink = ({ to, icon, label, active }) => (
    <Link to={to} className={`flex flex-col items-center justify-center w-full h-full transition-colors group ${active ? 'text-primary' : 'text-gray-400 dark:text-gray-500 hover:text-primary'}`}>
        <span className={`material-icons-round text-2xl mb-0.5 transition-transform ${active ? '' : 'group-hover:scale-110'}`}>{icon}</span>
        <span className={`text-[10px] font-medium ${active ? 'font-bold' : ''}`}>{label}</span>
    </Link>
);

const BottomNavigation = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    // Don't show bottom nav on Chat screen
    if (currentPath === '/chat') return null;

    return (
        <nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark h-16 sm:h-20 pb-safe z-50">
            <div className="flex justify-between items-center h-full max-w-md mx-auto px-2">
                <NavLink to="/" icon="insights" label="Insights" active={currentPath === '/'} />
                <NavLink to="/schedule" icon="calendar_today" label="Schedule" active={currentPath === '/schedule'} />
                <div className="relative -top-6">
                    <Link to="/chat" className="w-14 h-14 bg-primary hover:bg-primary-dark rounded-full shadow-lg shadow-green-500/40 flex items-center justify-center text-white transition-transform active:scale-95 ring-4 ring-background-light dark:ring-background-dark">
                        <span className="material-icons-round text-2xl">chat_bubble</span>
                    </Link>
                </div>
                <NavLink to="/clients" icon="people" label="Clients" active={currentPath === '/clients'} />
                <NavLink to="/invoices" icon="receipt_long" label="Invoices" active={currentPath === '/invoices'} />
            </div>
        </nav>
    );
};

const ThemeToggle = () => {
     const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };
    return (
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 absolute top-3 right-16 z-[60]">
            <span className="material-icons-round text-xl">dark_mode</span>
        </button>
    )
}


// --- Screen 1: Chat Job Entry ---
const ChatScreen = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [chatHistory, setChatHistory] = useState([
        {
            type: 'received',
            text: "Good morning! Ready to manage your day. Just text me the details when you finish a job or need to schedule one.",
            time: "10:23 AM"
        },
        {
            type: 'sent',
            text: "Add job Fix faucet for Bob at 42 Wallaby Way $80",
            time: "10:24 AM"
        },
        {
            type: 'received',
            text: "Got it. I've extracted the details. Does this look right?",
            time: "10:24 AM",
            isCard: true
        }
    ]);
    const scrollRef = useRef(null);

    useEffect(() => {
        if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [chatHistory]);

    const handleSend = () => {
        if (!message.trim()) return;
        const newMsg = {
            type: 'sent',
            text: message,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatHistory([...chatHistory, newMsg]);
        setMessage("");
        
        // Mock reply
        setTimeout(() => {
            setChatHistory(prev => [...prev, {
                type: 'received',
                text: "I've noted that down. Anything else?",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-background-dark">
            <header className="flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark shrink-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-2xl">chevron_left</span>
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-md">
                            <span className="material-icons-round text-lg">smart_toy</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-base text-slate-900 dark:text-white leading-tight">HereCRM AI</h1>
                            <p className="text-xs text-primary font-medium flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span> Online
                            </p>
                        </div>
                    </div>
                </div>
                <button className="p-2 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-primary">
                    <span className="material-icons-round">more_vert</span>
                </button>
            </header>

            <main className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar" ref={scrollRef}>
                <div className="flex justify-center">
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/50 px-3 py-1 rounded-full">Today, 10:23 AM</span>
                </div>

                {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.type === 'sent' ? 'justify-end' : ''} w-full`}>
                        {msg.type === 'received' && (
                            <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white shadow-sm self-end mb-1">
                                <span className="material-icons-round text-sm">smart_toy</span>
                            </div>
                        )}
                        <div className={`flex flex-col gap-1 ${msg.type === 'sent' ? 'items-end max-w-[85%]' : 'w-full max-w-sm'}`}>
                            {msg.isCard ? (
                                <>
                                    <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50 w-fit mb-1">
                                        <p className="text-[15px] text-slate-700 dark:text-slate-200">{msg.text}</p>
                                    </div>
                                    {/* Job Card */}
                                    <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full">
                                        <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">verified</span>
                                                <span className="text-xs font-bold text-primary tracking-wide uppercase">New Job Draft</span>
                                            </div>
                                            <button className="text-xs font-medium text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-1">
                                                Edit <span className="material-icons-round text-[14px]">edit</span>
                                            </button>
                                        </div>
                                        <div className="p-4 space-y-4">
                                            <div className="flex items-start gap-3">
                                                <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                                                    <span className="material-icons-round text-lg">person</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Customer</p>
                                                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Bob</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                                                    <span className="material-icons-round text-lg">build</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Service</p>
                                                    <p className="text-sm font-medium text-slate-800 dark:text-white">Fix faucet</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                                                    <span className="material-icons-round text-lg">location_on</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                                                    <p className="text-sm font-medium text-slate-800 dark:text-white">42 Wallaby Way</p>
                                                </div>
                                            </div>
                                            <div className="border-t border-slate-100 dark:border-slate-700/50 my-2"></div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-500 dark:text-slate-400">Total Estimate</span>
                                                <span className="text-xl font-bold text-slate-900 dark:text-white">$80.00</span>
                                            </div>
                                        </div>
                                        <div className="p-3 pt-0">
                                            <button onClick={() => navigate('/schedule')} className="w-full bg-primary hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                                                <span>Confirm & Create Job</span>
                                                <span className="material-icons-round text-lg">arrow_forward</span>
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className={`${msg.type === 'sent' ? 'bg-primary text-white rounded-br-sm' : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700/50 rounded-bl-sm'} p-3.5 rounded-2xl shadow-sm`}>
                                    <p className="text-[15px] leading-relaxed">{msg.text}</p>
                                </div>
                            )}
                            <span className={`text-[10px] text-slate-400 ${msg.type === 'sent' ? 'mr-1' : 'ml-1'}`}>{msg.time}</span>
                        </div>
                    </div>
                ))}
                <div className="h-4"></div>
            </main>

            <footer className="bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark px-4 py-3 shrink-0 pb-safe z-20">
                <div className="flex gap-2 overflow-x-auto no-scrollbar mb-3 pb-1">
                    {['Change Price', 'Add Note', 'Schedule Later'].map(t => (
                        <button key={t} className="whitespace-nowrap px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all">
                            {t}
                        </button>
                    ))}
                </div>
                <div className="flex items-end gap-3">
                    <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <span className="material-icons-round text-2xl">add_circle_outline</span>
                    </button>
                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-[20px] px-4 py-2.5 flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <input 
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            className="bg-transparent border-none focus:ring-0 p-0 w-full text-[15px] text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 resize-none" 
                            placeholder="Type a message..." 
                            type="text"
                        />
                    </div>
                    <button onClick={handleSend} className="p-2.5 rounded-full bg-primary hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all active:scale-95">
                        <span className="material-icons-round text-xl flex items-center justify-center">{message.length > 0 ? 'send' : 'mic'}</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

// --- Screen 2: Schedule ---
const ScheduleScreen = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col overflow-hidden">
            <header className="pt-8 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-glow">
                        <span className="material-icons-round">calendar_today</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Schedule</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">HereCRM</p>
                    </div>
                </div>
                <Link to="/clients" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                    <span className="material-icons-round text-2xl">account_circle</span>
                </Link>
            </header>

            <section className="py-4 px-4 bg-background-light dark:bg-background-dark shrink-0">
                <div className="flex items-center justify-between mb-4 px-2">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">January 2024</h2>
                    <div className="flex gap-2">
                        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_left</span>
                        </button>
                        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_right</span>
                        </button>
                    </div>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar px-2 pb-2">
                    {['18', '19', '20', '21', '22'].map((d, i) => {
                        const active = d === '19';
                        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
                        return (
                            <div key={d} className={`flex flex-col items-center justify-center min-w-[60px] h-[80px] rounded-2xl border shrink-0 transition-transform ${active ? 'bg-primary text-white shadow-glow scale-105 border-transparent' : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 shadow-sm'}`}>
                                <span className={`text-xs font-semibold uppercase ${active ? 'text-green-100' : 'text-gray-400'}`}>{days[i]}</span>
                                <span className={`text-lg font-bold ${active ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>{d}</span>
                                {active && <div className="w-1 h-1 bg-white rounded-full mt-1"></div>}
                            </div>
                        )
                    })}
                </div>
            </section>

            <main className="flex-1 px-6 pb-24 overflow-y-auto no-scrollbar relative">
                <div className="absolute left-[3.25rem] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0 hidden sm:block"></div>
                
                {/* Job 1 */}
                <div className="relative z-10 mb-6 flex gap-4 opacity-75 grayscale-[0.5]">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">9:00</span>
                        <span className="text-xs text-gray-400">AM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group" onClick={() => navigate('/clients')}>
                        <div className="absolute top-0 right-0 p-3">
                            <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full p-1">
                                <span className="material-icons-round text-base font-bold">check</span>
                            </div>
                        </div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 text-lg mb-1">AC Maintenance</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons-round text-gray-400 text-sm">person</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Alice Smith</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-500 leading-snug">129 W 81st St, New York, NY</span>
                        </div>
                    </div>
                </div>

                {/* Job 2 - Active */}
                <div className="relative z-10 mb-6 flex gap-4">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-primary">10:30</span>
                        <span className="text-xs text-primary">AM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-700 ring-2 ring-primary/5 dark:ring-primary/20">
                        <div className="flex justify-between items-start mb-2">
                            <span className="inline-block px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold uppercase tracking-wide">Next Job</span>
                            <span className="text-sm font-medium text-gray-400">1h 30m</span>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-xl mb-1">Furnace Repair</h3>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">BJ</div>
                            <span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">Bob Jones</span>
                        </div>
                        <div className="flex items-start gap-2 mb-5">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 leading-snug">500 W 23rd St, New York, NY</span>
                        </div>
                        <button className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95">
                            <span className="material-icons-round">play_arrow</span>
                            Start Job
                        </button>
                    </div>
                </div>
                
                 {/* Job 3 */}
                 <div className="relative z-10 mb-6 flex gap-4">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">12:00</span>
                        <span className="text-xs text-gray-400">PM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 text-lg mb-1">Thermostat Install</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons-round text-gray-400 text-sm">person</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Charlie Brown</span>
                        </div>
                        <div className="flex items-start gap-2 mb-3">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-500 leading-snug">Loc: Customer</span>
                        </div>
                        <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <span className="text-xs text-gray-400 font-medium">$150.00 Est.</span>
                            <button className="text-sm text-primary font-semibold hover:underline">View Details</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Screen 3: Client Profile ---
const ClientProfileScreen = () => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-50 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shrink-0">
                <div className="px-4 h-14 flex items-center justify-between">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors">
                        <span className="material-icons-round text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-base font-semibold">Client Details</h1>
                    <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary transition-colors font-medium text-sm">
                        Edit
                    </button>
                </div>
            </header>
            <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full overflow-y-auto no-scrollbar">
                <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center mb-3 text-2xl font-bold text-primary border-2 border-white dark:border-gray-700 shadow-md">
                        BO
                    </div>
                    <h2 className="text-xl font-bold mb-1">Bob O'Connor</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 text-center px-4">
                        963 Prospect Ave #A, Bronx, NY 10459
                    </p>
                    <div className="flex items-center justify-center space-x-6 w-full">
                        {['call', 'message', 'email', 'map'].map(icon => (
                            <button key={icon} className="flex flex-col items-center group">
                                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                    <span className="material-icons-round text-xl">{icon}</span>
                                </div>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">{icon}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Lifetime Value</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">$3,450.00</div>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Last Visit</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">Jan 19</div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">Job History</h3>
                    <button onClick={() => navigate('/chat')} className="text-xs font-medium text-primary bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                        + New Job
                    </button>
                </div>
                <div className="space-y-3 pb-24">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="text-sm font-bold text-gray-900 dark:text-white">AC Maintenance Check</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Jan 19, 2024 • 9:00 AM</div>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Paid</span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                            Performed routine maintenance on HVAC unit. Replaced filter (Size 20x20x1). Checked coolant levels. All good.
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                            <span className="text-sm font-semibold">$129.00</span>
                            <button className="text-primary text-xs font-medium flex items-center hover:underline">
                                View Invoice <span className="material-icons-round text-sm ml-1">chevron_right</span>
                            </button>
                        </div>
                    </div>
                     <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500"></div>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="text-sm font-bold text-gray-900 dark:text-white">Furnace Repair</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Nov 05, 2023 • 10:30 AM</div>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">Invoiced</span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                            Emergency call. Pilot light issue. Cleaned sensor and restarted system.
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                            <span className="text-sm font-semibold">$500.00</span>
                            <button className="text-primary text-xs font-medium flex items-center hover:underline">
                                Resend Invoice <span className="material-icons-round text-sm ml-1">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Screen 4: Dashboard ---
const DashboardScreen = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 flex flex-col">
            <header className="sticky top-0 z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                        <span className="material-icons-round text-lg">chat</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">HereCRM</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
                        <span className="material-icons-round">notifications</span>
                    </button>
                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border-2 border-white dark:border-gray-600">
                        <img alt="User Profile" className="w-full h-full object-cover" src="https://ui-avatars.com/api/?name=Admin+User&background=random" />
                    </div>
                </div>
            </header>
            <main className="max-w-md mx-auto px-4 pt-6 space-y-6 flex-1 w-full overflow-y-auto no-scrollbar">
                <div>
                    <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">Sales Pipeline</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Your business health at a glance.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span className="material-icons-round text-primary text-4xl">payments</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Revenue (Mo)</p>
                        <h3 className="text-2xl font-extrabold mt-1 text-text-light dark:text-text-dark">$12,450</h3>
                        <div className="flex items-center mt-2 text-xs font-medium text-green-500 bg-green-100 dark:bg-green-900/30 w-fit px-2 py-0.5 rounded-full">
                            <span className="material-icons-round text-sm mr-0.5">trending_up</span>
                            +15%
                        </div>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span className="material-icons-round text-orange-400 text-4xl">bolt</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Active Leads</p>
                        <h3 className="text-2xl font-extrabold mt-1 text-text-light dark:text-text-dark">8</h3>
                        <div className="flex items-center mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                            <span>3 need follow-up</span>
                        </div>
                    </div>
                </div>
                
                <section>
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-text-light dark:text-text-dark">Pipeline Stages</h3>
                        <button className="text-primary text-sm font-semibold hover:text-primary-dark">View All</button>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-1 shadow-soft border border-gray-100 dark:border-gray-800 space-y-1">
                        {[
                            { title: 'Pending Confirmation', sub: '3 Jobs waiting', val: '$850', color: 'text-primary', icon: 'pending_actions', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                            { title: 'In Progress', sub: '5 Jobs scheduled', val: '$1,200', color: 'text-orange-500', icon: 'engineering', bg: 'bg-orange-100 dark:bg-orange-900/30' },
                            { title: 'Unpaid Invoices', sub: '2 Overdue', val: '$450', color: 'text-red-500', icon: 'receipt_long', bg: 'bg-red-100 dark:bg-red-900/30' }
                        ].map((item, idx) => (
                            <div key={idx} className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors cursor-pointer group">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center ${item.color.replace('text-primary', 'text-primary')}`}>
                                            <span className="material-icons-round text-xl">{item.icon}</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-text-light dark:text-text-dark">{item.title}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.sub}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-400 dark:text-gray-500 group-hover:text-primary transition-colors">
                                        <span className={`font-bold text-sm mr-2 ${idx === 2 ? 'text-red-500' : ''}`}>{item.val}</span>
                                        <span className="material-icons-round text-lg">chevron_right</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="pb-8">
                    <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-3">Recent Activity</h3>
                    <div className="space-y-3">
                        <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-soft border border-gray-100 dark:border-gray-800 flex gap-3 items-start">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <p className="text-sm font-semibold text-text-light dark:text-text-dark">Invoice Sent</p>
                                    <span className="text-xs text-gray-400 dark:text-gray-500">2m ago</span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Invoice #1024 sent to <span className="font-medium text-text-light dark:text-text-dark">Alice Smith</span> for $120.00.</p>
                            </div>
                        </div>
                        <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-soft border border-gray-100 dark:border-gray-800 flex gap-3 items-start">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0"></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <p className="text-sm font-semibold text-text-light dark:text-text-dark">New Lead</p>
                                    <span className="text-xs text-gray-400 dark:text-gray-500">3h ago</span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Contact from <span className="font-medium text-text-light dark:text-text-dark">John O'Connor</span> regarding "Leaky Faucet".</p>
                                <div className="mt-2">
                                    <button onClick={() => navigate('/chat')} className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-lg font-semibold hover:bg-primary/20 transition-colors">Start Chat</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

const App = () => {
    return (
        <MemoryRouter>
            <ThemeToggle />
            <div className="h-full flex flex-col bg-background-light dark:bg-background-dark max-w-md mx-auto shadow-2xl relative">
                <div className="flex-1 overflow-hidden relative">
                    <Routes>
                        <Route path="/" element={<DashboardScreen />} />
                        <Route path="/chat" element={<ChatScreen />} />
                        <Route path="/schedule" element={<ScheduleScreen />} />
                        <Route path="/clients" element={<ClientProfileScreen />} />
                        <Route path="/invoices" element={<div className="flex items-center justify-center h-full text-gray-400">Invoices Prototype Placeholder</div>} />
                    </Routes>
                </div>
                <BottomNavigation />
            </div>
        </MemoryRouter>
    );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      console.log('SW registered: ', registration);
    }).catch((registrationError) => {
      console.log('SW registration failed: ', registrationError);
    });
  });
}

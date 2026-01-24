import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';

const ChatScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // customer_id
    const [message, setMessage] = useState("");
    const [chatHistory, setChatHistory] = useState([]);
    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(!!id);
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef(null);

    // Initial load: either fetch customer history or set default AI mock
    useEffect(() => {
        const loadChat = async () => {
             if (id) {
                setLoading(true);
                try {
                    const [historyData, customerData] = await Promise.all([
                        api.getChatHistory(id),
                        api.getCustomer(id)
                    ]);
                    
                    // Transform API history to UI format
                    const formattedHistory = historyData.map(msg => ({
                        type: msg.is_outbound ? 'sent' : 'received',
                        text: msg.content,
                        time: new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isCard: false // Assuming API messages are just text for now
                    }));
                    
                    setChatHistory(formattedHistory);
                    setCustomer(customerData);
                } catch (err) {
                    console.error("Failed to load chat:", err);
                    // Fallback or error handling
                    setChatHistory([{ type: 'received', text: "Error loading chat history.", time: 'Now' }]);
                } finally {
                    setLoading(false);
                }
             } else {
                 // Mock AI Chat
                 setChatHistory([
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
             }
        };
        loadChat();
    }, [id]);

    useEffect(() => {
        if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [chatHistory, loading, isThinking]);

    const handleSend = async () => {
        if (!message.trim()) return;
        
        const text = message; // Capture for use
        setMessage("");

        // UI update immediately
        setChatHistory(prev => [...prev, {
            type: 'sent',
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);

        if (id) {
            // Send to Real API
            try {
                await api.sendMessage({
                    customer_id: parseInt(id),
                    message: text
                });
                // Note: Real confirmation might come via websocket or re-fetch, but for now we assume success.
                // Optionally re-fetch history or just append locally.
            } catch (err) {
                 console.error("Failed to send message:", err);
                 setChatHistory(prev => [...prev, {
                    type: 'received',
                    text: "Error sending message.",
                    time: 'Now',
                    error: true
                }]);
            }
        } else {
            // Mock AI Reply
            setIsThinking(true);
            setTimeout(() => {
                setIsThinking(false);
                setChatHistory(prev => [...prev, {
                    type: 'received',
                    text: "I've noted that down. Anything else?",
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
            }, 1000);
        }
    };


    const headerTitle = customer ? customer.name : "HereCRM AI";
    const statusText = customer ? "Customer" : "Online";

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-background-dark">
            <Header 
                title={headerTitle}
                subtitle={
                     <span className="text-primary flex items-center gap-1">
                        { !id && <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse mr-1"></span> } {statusText}
                     </span>
                }
                avatar={
                    <div className={`w-8 h-8 rounded-full ${customer ? 'bg-blue-500' : 'bg-primary'} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                        {customer ? (customer.name ? customer.name.substring(0,2).toUpperCase() : 'C') : <span className="material-icons-round text-lg">smart_toy</span>}
                    </div>
                }
                backButton={true}
                rightAction={
                    <button className="p-2 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-primary">
                        <span className="material-icons-round">more_vert</span>
                    </button>
                }
            />

            <main className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar" ref={scrollRef}>
                <div className="flex justify-center">
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/50 px-3 py-1 rounded-full">Today</span>
                </div>
                
                {loading && (
                    <div className="flex justify-center py-4">
                         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                )}

                {!loading && chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.type === 'sent' ? 'justify-end' : ''} w-full`}>
                        {msg.type === 'received' && (
                            <div className={`w-8 h-8 rounded-full ${customer ? 'bg-blue-500' : 'bg-primary'} shrink-0 flex items-center justify-center text-white shadow-sm self-end mb-1`}>
                                {customer ? (customer.name ? customer.name.substring(0,2).toUpperCase() : 'C') : <span className="material-icons-round text-sm">smart_toy</span>}
                            </div>
                        )}
                        <div className={`flex flex-col gap-1 ${msg.type === 'sent' ? 'items-end max-w-[85%]' : 'w-full max-w-sm'}`}>
                            {msg.isCard ? (
                                <>
                                    <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50 w-fit mb-1">
                                        <p className="text-[15px] text-slate-700 dark:text-slate-200">{msg.text}</p>
                                    </div>
                                    {/* Job Card Placeholder - Only for AI mock demo logic for now */}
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
                                            {/* ... more simplified card content ... */}
                                             <div className="flex items-center justify-between mt-2">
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
                                    {msg.error && <p className="text-xs text-red-200 mt-1">Failed to send</p>}
                                </div>
                            )}
                            <span className={`text-[10px] text-slate-400 ${msg.type === 'sent' ? 'mr-1' : 'ml-1'}`}>{msg.time}</span>
                        </div>
                    </div>
                ))}
                
                {isThinking && (
                    <div className="flex gap-3 w-full">
                         <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white shadow-sm self-end mb-1">
                             <span className="material-icons-round text-md">smart_toy</span>
                         </div>
                         <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50 w-fit mb-1 flex items-center gap-1">
                             <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                             <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                             <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                         </div>
                    </div>
                )}
                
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
                            disabled={loading}
                        />
                    </div>
                    <button onClick={handleSend} disabled={loading} className="p-2.5 rounded-full bg-primary hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:scale-100">
                        <span className="material-icons-round text-xl flex items-center justify-center">{message.length > 0 ? 'send' : 'mic'}</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default ChatScreen;

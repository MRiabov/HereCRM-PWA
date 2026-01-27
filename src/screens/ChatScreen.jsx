import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';
import ChatToolCard from '../components/ChatToolCard';

const ChatScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // customer_id
    const [message, setMessage] = useState("");
    const [chatHistory, setChatHistory] = useState([]);
    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef(null);
    const fileInputRef = useRef(null);
    const textInputRef = useRef(null);
    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState("");
    const handleAttach = () => {
        fileInputRef.current?.click();
    };
    const handleSuggestionClick = (action) => {
        let template = "";
        switch (action) {
            case "Add Job":
                template = "add job for: \nin location: \nphone number: ";
                break;
            case "Add Lead":
                template = "add lead with name: \nin location: \nphone number: ";
                break;
            case "Show Schedule":
                template = "Show my schedule for today";
                break;
            default:
                return;
        }
        setMessage(template);
        setTimeout(() => {
            textInputRef.current?.focus();
            textInputRef.current?.setSelectionRange(template.length, template.length);
        }, 0);
    };

    // Initial load: either fetch customer history or fetch AI assistant history
    useEffect(() => {
        const loadChat = async () => {
             setLoading(true);
             try {
                // Fetch history (with or without ID) and optionally customer info
                const [historyData, customerData] = await Promise.all([
                    api.getChatHistory(id ? id : null),
                    id ? api.getCustomer(id) : Promise.resolve(null)
                ]);
                
                // Transform API history to UI format
                const formattedHistory = historyData.map(msg => {
                    const parsed = parseResponse(msg.content);
                    return {
                        type: msg.role === 'user' ? 'sent' : 'received',
                        text: parsed.text,
                        time: new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isCard: parsed.isCard,
                        tool: parsed.tool,
                        cardData: parsed.cardData,
                                                isExecuted: msg.is_executed,
                                                status: 'sent'
                        ,
                        id: msg.id
                    };
                });
                
                if (formattedHistory.length > 0) {
                    setChatHistory(formattedHistory);
                } else if (!id) {
                     // fall back to mock welcome message ONLY if history is empty and it's AI chat
                     setChatHistory([{ type: 'received', text: "Welcome to HereCRM! I am ready to manage your day. Just text me the details when you finish a job or need to schedule one.", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'sent' }]);
                }
                setCustomer(customerData);
             } catch (err) {
                 console.error("Failed to load chat:", err);
                 // Don't show generic error if it's just a 401 we're about to retry (unlikely now with render-time registration)
                 setChatHistory([{ type: 'received', text: "Error loading chat history. Please try again or refresh.", time: 'Now', status: 'error' }]);
             } finally {
                 setLoading(false);
             }
        };
        loadChat();
    }, [id]);

    useEffect(() => {
        if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [chatHistory, loading, isThinking]);

    const parseResponse = (content) => {
        let parsed = content;
        try {
            // If it's a string that looks like JSON, parse it
            if (typeof content === 'string' && (content.trim().startsWith('{') || content.trim().startsWith('['))) {
                parsed = JSON.parse(content);
            }
            
            // Handle nested JSON in 'content' field if it exists
            if (parsed && typeof parsed === 'object' && parsed.content && typeof parsed.content === 'string') {
                try {
                    if (parsed.content.trim().startsWith('{') || parsed.content.trim().startsWith('[')) {
                        const nestedParsed = JSON.parse(parsed.content);
                        // Merge nested content if it looks like a tool response
                        if (nestedParsed.tool || nestedParsed.status === 'proposed') {
                            parsed = {
                                ...parsed,
                                ...nestedParsed,
                                // Use nested content as the main text if it's not just the tool data
                                text: nestedParsed.content || nestedParsed.message || parsed.text || "" 
                            };
                        }
                    }
                } catch (e) {
                    // Nested parsing failed, ignore
                }
            }

            // Now handle the parsed object (or the original if it was already an object)
            if (parsed && typeof parsed === 'object') {
                // Detect tool calls or generic 'card' type
                if (parsed.tool || parsed.type === 'job_draft' || parsed.type === 'card' || parsed.isCard || parsed.status === 'proposed') {
                    
                    // Filter out generic AI text
                    let displayText = parsed.text || parsed.content || parsed.message || "";
                    if (displayText === "I've prepared a draft for you. Please confirm below." || 
                        displayText.includes("prepared a draft")) {
                        displayText = "";
                    }

                    return {
                        text: displayText,
                        isCard: true,
                        tool: parsed.tool || 'AddJobTool', // Default for legacy/v1 drafts
                        cardData: parsed.data || parsed
                    };
                }
            }
        } catch (e) {
            // Not JSON or failed to parse, treat as plain text
        }
        return { 
            text: parsed?.content || parsed?.message || parsed?.text || (typeof content === 'string' ? content : JSON.stringify(content)), 
            isCard: false 
        };
    };

    const handleSend = async () => {
        if (!message.trim()) return;
        
        const text = message; // Capture for use
        setMessage("");

        // optimistically add message
        const optimisticMsg = {
            type: 'sent',
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'sending'
        };

        setChatHistory(prev => [...prev, optimisticMsg]);

        if (id) {
            // Send to Real Customer Chat API
            try {
                const response = await api.sendMessage({
                    customer_id: parseInt(id),
                    message: text
                });
                
                // Replace optimistic message with real one
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    const index = newHistory.findLastIndex(m => m.text === text && m.status === 'sending');
                    if (index !== -1) {
                         const parsed = parseResponse(response);
                         newHistory[index] = {
                            type: response.is_outbound ? 'sent' : 'received',
                            text: parsed.text,
                            time: new Date(response.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            status: 'sent',
                            isCard: parsed.isCard,
                            tool: parsed.tool,
                            cardData: parsed.cardData
                         };
                    }
                    return newHistory;
                });
            } catch (err) {
                 console.error("Failed to send message:", err);
                 setChatHistory(prev => {
                    const newHistory = [...prev];
                    const index = newHistory.findLastIndex(m => m.text === text && m.status === 'sending');
                    if (index !== -1) {
                        newHistory[index] = { ...newHistory[index], status: 'error', error: true };
                    }
                    return newHistory;
                 });
            }
        } else {
            // Send to General AI Agent API
            setIsThinking(true);
            try {
                const response = await api.sendAssistantMessage({
                    message: text
                });
                
                setIsThinking(false);
                
                // Handle success
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    // Update user message status
                    const index = newHistory.findLastIndex(m => m.text === text && m.status === 'sending');
                    if (index !== -1) {
                        newHistory[index] = { ...newHistory[index], status: 'sent' };
                    }
                    
                    const parsed = parseResponse(response);
                    
                    return [
                        ...newHistory,
                        {
                            type: 'received',
                            text: parsed.text,
                            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            status: 'sent',
                            isCard: parsed.isCard,
                            tool: parsed.tool,
                            cardData: parsed.cardData
                        }
                    ];
                });

            } catch (err) {
                console.error("Failed to send AI message:", err);
                setIsThinking(false);
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    const index = newHistory.findLastIndex(m => m.text === text && m.status === 'sending');
                    if (index !== -1) {
                        newHistory[index] = { ...newHistory[index], status: 'error', error: true };
                    }
                    return newHistory;
                 });
                 // Optional: Show error message from bot
                 setChatHistory(prev => [
                    ...prev,
                    {
                        type: 'received',
                        text: "I'm having trouble connecting to the server right now. Please try again.",
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        status: 'error'
                    }
                 ]);
            }
        }
    };

    const handleExecuteTool = async (toolName, data, messageIndex) => {
        try {
            setIsThinking(true);
            const response = await api.executeToolCall(toolName, data);
            setIsThinking(false);
            
            const parsed = parseResponse(response);
            
            // Mark the specific message as executed
            if (messageIndex !== undefined) {
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    if (newHistory[messageIndex]) {
                        newHistory[messageIndex] = {
                            ...newHistory[messageIndex],
                            isExecuted: true
                        };
                    }
                    return newHistory;
                });
            }
            
            setChatHistory(prev => [
                ...prev,
                {
                    type: 'received',
                    text: parsed.text,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    status: 'sent',
                    isCard: parsed.isCard,
                    tool: parsed.tool,
                    cardData: parsed.cardData
                }
            ]);
        } catch (err) {
            // Handle "no pending tool" error by re-requesting the draft
            if (err.message && err.message.toLowerCase().includes("no pending tool")) {

                try {
                     const prompt = `Prepare a draft for tool "${toolName}" with these precise arguments: ${JSON.stringify(data)}. Do not ask for more info, just create the draft.`;
                     const draftResponse = await api.sendAssistantMessage({ message: prompt });
                     
                     const parsedDraft = parseResponse(draftResponse);
                     
                     if (parsedDraft.isCard && (parsedDraft.tool === toolName || parsedDraft.tool === 'AddJobTool')) { // Fallback for default tool

                         const retryResponse = await api.executeToolCall(toolName, data);
                         setIsThinking(false);
                         
                         // Mark as executed on retry as well
                         if (messageIndex !== undefined) {
                             setChatHistory(prev => {
                                 const newHistory = [...prev];
                                 if (newHistory[messageIndex]) {
                                     newHistory[messageIndex] = {
                                         ...newHistory[messageIndex],
                                         isExecuted: true
                                     };
                                 }
                                 return newHistory;
                             });
                         }

                         const parsedRetry = parseResponse(retryResponse);
                         setChatHistory(prev => [
                            ...prev,
                            {
                                type: 'received',
                                text: parsedRetry.text,
                                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                status: 'sent',
                                isCard: parsedRetry.isCard,
                                tool: parsedRetry.tool,
                                cardData: parsedRetry.cardData
                            }
                        ]);
                        return;
                     }
                } catch (retryErr) {
                    console.error("Retry failed:", retryErr);
                }
            }

            console.error("Failed to execute tool:", err);
            setIsThinking(false);
            setChatHistory(prev => [
                ...prev,
                {
                    type: 'received',
                    text: `Error executing ${toolName}: ${err.message}`,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    status: 'error'
                }
            ]);
        }
    };


    const handleRetry = async (msg, index) => {
        // Optimistically update status to 'sending' and clear error
        setChatHistory(prev => {
            const newHistory = [...prev];
            if (newHistory[index]) {
                newHistory[index] = { ...newHistory[index], status: 'sending', error: false };
            }
            return newHistory;
        });

        const retryId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString();

        if (id) {
            // Send to Real Customer Chat API
            try {
                const response = await api.sendMessage({
                    customer_id: parseInt(id),
                    message: msg.text,
                    retry_id: retryId
                });
                
                // Update message with real one
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    if (newHistory[index]) {
                         const parsed = parseResponse(response);
                         newHistory[index] = {
                            type: response.is_outbound ? 'sent' : 'received',
                            text: parsed.text,
                            time: new Date(response.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            status: 'sent',
                            isCard: parsed.isCard,
                            tool: parsed.tool,
                            cardData: parsed.cardData
                         };
                    }
                    return newHistory;
                });
            } catch (err) {
                 console.error("Retry failed:", err);
                 setChatHistory(prev => {
                    const newHistory = [...prev];
                    if (newHistory[index]) {
                        newHistory[index] = { ...newHistory[index], status: 'error', error: true };
                    }
                    return newHistory;
                 });
            }
        } else {
            // Send to General AI Agent API
            setIsThinking(true);
            try {
                const response = await api.sendAssistantMessage({
                    message: msg.text,
                    retry_id: retryId
                });
                
                setIsThinking(false);
                
                // Handle success
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    // Update user message status
                    if (newHistory[index]) {
                        newHistory[index] = { ...newHistory[index], status: 'sent' };
                    }
                    
                    const parsed = parseResponse(response);
                    
                    return [
                        ...newHistory,
                        {
                            type: 'received',
                            text: parsed.text,
                            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            status: 'sent',
                            isCard: parsed.isCard,
                            tool: parsed.tool,
                            cardData: parsed.cardData
                        }
                    ];
                });

            } catch (err) {
                console.error("Failed to retry AI message:", err);
                setIsThinking(false);
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    if (newHistory[index]) {
                        newHistory[index] = { ...newHistory[index], status: 'error', error: true };
                    }
                    return newHistory;
                 });
            }
        }
    };



    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            console.log("Selected file:", file.name);
            // In a real app, you'd upload this file or add it to the chat
            // For now, we'll just show a local notification
            const optimisticMsg = {
                type: 'sent',
                text: `📎 Attached: ${file.name}`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'sent'
            };
            setChatHistory(prev => [...prev, optimisticMsg]);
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

                {!loading && chatHistory.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 px-8 mt-10">
                        <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-primary/40">
                             <span className="material-icons-round text-5xl">chat_bubble_outline</span>
                        </div>
                        <div>
                            <p className="text-lg font-bold text-slate-700 dark:text-slate-200">No messages yet</p>
                            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Start the conversation by sending a message below.</p>
                        </div>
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
                                    {msg.text && (
                                        <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50 w-fit mb-1">
                                            <p className="text-[15px] text-slate-700 dark:text-slate-200 whitespace-pre-wrap">{msg.text}</p>
                                        </div>
                                    )}
                                    <ChatToolCard 
                                        tool={msg.tool} 
                                        data={msg.cardData} 
                                        isExecuted={msg.isExecuted}
                                        onExecute={(tool, data) => handleExecuteTool(tool, data, idx)}
                                    />
                                </>
                            ) : (
                                <div className={`relative group ${msg.type === 'sent' ? 'bg-primary text-white rounded-br-sm' : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700/50 rounded-bl-sm'} p-3.5 rounded-2xl shadow-sm ${msg.status === 'sending' ? 'opacity-70' : ''}`}>
                                    {editingId === msg.id ? (
                                        <div className="min-w-[200px]">
                                            <textarea 
                                                value={editContent}
                                                onChange={(e) => setEditContent(e.target.value)}
                                                className="w-full bg-white/20 text-white placeholder-white/70 border border-white/30 rounded p-1 text-[15px] focus:outline-none resize-none mb-2"
                                                rows={Math.max(2, editContent.split('\n').length)}
                                                autoFocus
                                            />
                                            <div className="flex justify-end gap-2">
                                                <button 
                                                    onClick={cancelEdit}
                                                    className="px-2 py-1 text-xs bg-black/20 hover:bg-black/30 rounded text-white transition-colors"
                                                >
                                                    Cancel
                                                </button>
                                                <button 
                                                    onClick={saveEdit}
                                                    className="px-2 py-1 text-xs bg-white text-primary font-bold rounded shadow-sm hover:bg-slate-100 transition-colors"
                                                >
                                                    Save
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                            
                                            {msg.type === 'sent' && msg.status === 'sent' && msg.id && (
                                                <button 
                                                    onClick={() => startEdit(msg)}
                                                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-white/70 hover:text-white rounded-full hover:bg-white/10"
                                                    title="Edit message"
                                                >
                                                    <span className="material-icons-round text-[14px]">edit</span>
                                                </button>
                                            )}
                                        </>
                                    )}
                                    {msg.error && (
                                        <div className="hidden"></div> // Hidden but keeping logic if needed, error shown outside
                                    )}
                                </div>
                            )}
                            <div className={`flex items-center gap-1 text-[10px] text-slate-400 ${msg.type === 'sent' ? 'mr-1' : 'ml-1'}`}>
                                <span>{msg.time}</span>
                                {msg.status === 'sending' && <span className="material-icons-round text-[10px] animate-spin">sync</span>}
                                {msg.status === 'sent' && msg.type === 'sent' && <span className="material-icons-round text-[10px]">done</span>}
                            </div>
                            {msg.status === 'error' && msg.type === 'sent' && (
                                <button 
                                    onClick={() => handleRetry(msg, idx)}
                                    className="text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 flex items-center gap-1 mt-1 bg-red-50 dark:bg-red-900/20 px-2.5 py-1 rounded-full self-end border border-red-100 dark:border-red-900/30 transition-colors"
                                >
                                    <span className="material-icons-round text-[14px]">refresh</span>
                                    Retry
                                </button>
                            )}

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
                    {['Add Job', 'Add Lead', 'Show Schedule'].map(t => (
                        <button 
                            key={t} 
                            onClick={() => handleSuggestionClick(t)}
                            className="whitespace-nowrap px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full border border-transparent hover:border-slate-300 dark:hover:border-slate-600 transition-all"
                        >
                            {t}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        className="hidden" 
                    />
                    <button 
                        onClick={handleAttach}
                        className="hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors shrink-0"
                    >
                        <span className="material-icons-round text-2xl">attach_file</span>
                    </button>
                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-[20px] px-4 py-2.5 flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <textarea
                            ref={textInputRef}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            className="bg-transparent border-none focus:ring-0 p-0 w-full text-[15px] text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 resize-none no-scrollbar" 
                            placeholder="Type a message..." 
                            rows={message.split('\n').length > 1 ? Math.min(message.split('\n').length, 4) : 1}
                        />
                    </div>
                    {message.trim().length > 0 ? (
                        <button onClick={handleSend} disabled={loading} className="p-2.5 rounded-full bg-primary hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:scale-100 animate-in fade-in zoom-in duration-200 shrink-0">
                            <span className="material-icons-round text-xl flex items-center justify-center">send</span>
                        </button>
                    ) : (
                        <button 
                            type="button"
                            onClick={() => {

                                window.dispatchEvent(new CustomEvent('toggle-quick-actions'));
                            }}
                            className="w-11 h-11 shrink-0 rounded-full bg-primary text-white shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center p-0 overflow-hidden"
                        >
                            <span className="material-icons-round text-2xl leading-none flex items-center justify-center">add</span>
                        </button>
                    )}
                </div>
            </footer>
        </div>
    );
};

export default ChatScreen;
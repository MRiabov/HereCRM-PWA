import React from 'react';
import ChatToolCard from '../ChatToolCard';

const ChatMessage = ({
    msg,
    index,
    customer,
    isEditing,
    editContent,
    setEditContent,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
    onExecuteTool,
    onRetry
}) => {
    return (
        <div className={`flex gap-3 ${msg.type === 'sent' ? 'justify-end' : ''} w-full`}>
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
                            onExecute={(tool, data) => onExecuteTool(tool, data, index)}
                        />
                    </>
                ) : (
                    <div className={`relative group ${msg.type === 'sent' ? 'bg-primary text-white rounded-br-sm' : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700/50 rounded-bl-sm'} p-3.5 rounded-2xl shadow-sm ${msg.status === 'PENDING' ? 'opacity-70' : ''}`}>
                        {isEditing ? (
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
                                        onClick={onCancelEdit}
                                        className="px-2 py-1 text-xs bg-black/20 hover:bg-black/30 rounded text-white transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => onSaveEdit(msg.id, editContent)}
                                        className="px-2 py-1 text-xs bg-white text-primary font-bold rounded shadow-sm hover:bg-slate-100 transition-colors"
                                    >
                                        Save
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                                {msg.type === 'sent' && msg.status === 'SENT' && msg.id && (
                                    <button
                                        onClick={() => onStartEdit(msg)}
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
                    {msg.status === 'PENDING' && <span className="material-icons-round text-[10px] animate-spin">sync</span>}
                    {msg.status === 'SENT' && msg.type === 'sent' && <span className="material-icons-round text-[10px]">done</span>}
                </div>
                {msg.status === 'FAILED' && msg.type === 'sent' && (
                    <button
                        onClick={() => onRetry(msg, index)}
                        className="text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 flex items-center gap-1.5 mt-2 self-end hover:underline transition-all"
                    >
                        <span className="material-icons-round text-[16px]">refresh</span>
                        <span className="font-medium">Failed to send. Retry?</span>
                    </button>
                )}

            </div>
        </div>
    );
};

export default React.memo(ChatMessage);

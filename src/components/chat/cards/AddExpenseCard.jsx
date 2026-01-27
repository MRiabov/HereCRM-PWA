import React from 'react';
import EditableField from '../EditableField';

const AddExpenseCard = ({ tool = 'AddExpenseTool', data, onExecute, isExecuted = false }) => {
    const [editableData, setEditableData] = React.useState({
        category: data?.category || 'General',
        date: data?.date || new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        amount: data?.amount || 0,
        description: data?.description || ''
    });

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: field === 'amount' ? parseFloat(value) || 0 : value 
        }));
    };

    return (
        <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-soft chat-bubble-system transition-all duration-300 w-full mt-2">
            <div className="flex items-center gap-2 mb-4 text-primary">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="text-xs font-bold uppercase tracking-wider">{isExecuted ? 'Expense Confirmed' : 'Expense Recorded'}</span>
            </div>

            <div className={`bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 mb-5 border border-gray-100 dark:border-gray-700/50 ${isExecuted ? 'opacity-80 pointer-events-none' : ''}`}>
                <div className="grid grid-cols-2 gap-y-4">
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Category</p>
                        <EditableField 
                            value={editableData.category}
                            onChange={(val) => handleFieldChange('category', val)}
                            className="text-sm font-semibold text-gray-900 dark:text-white"
                        />
                    </div>
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Date</p>
                        <EditableField 
                            value={editableData.date}
                            onChange={(val) => handleFieldChange('date', val)}
                            className="text-sm font-semibold text-gray-900 dark:text-white"
                        />
                    </div>
                    <div className="col-span-2">
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Amount</p>
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-2xl font-bold text-gray-900 dark:text-white">$</span>
                            <EditableField 
                                value={typeof editableData.amount === 'number' ? editableData.amount.toFixed(2) : editableData.amount}
                                onChange={(val) => handleFieldChange('amount', val)}
                                type="number"
                                className="text-2xl font-bold text-gray-900 dark:text-white"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <button 
                    disabled={isExecuted}
                    onClick={() => onExecute && onExecute('AttachReceiptTool', editableData)}
                    className={`w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        isExecuted 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500' 
                        : 'bg-primary text-white shadow-glow active:scale-[0.98]'
                    }`}
                >
                    <span className="material-symbols-outlined text-xl">{isExecuted ? 'check_circle' : 'photo_camera'}</span>
                    {isExecuted ? 'Confirmed' : 'Attach Receipt'}
                </button>
                {!isExecuted && (
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            id="save-expense-btn"
                            onClick={() => onExecute(tool, editableData)}
                            className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 active:bg-gray-200 transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">save</span>
                            Save
                        </button>
                        <button 
                            id="undo-expense-btn"
                            onClick={() => onExecute('UndoTool', { tool: tool, data: data })}
                            className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 active:bg-gray-200 transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">undo</span>
                            Undo
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddExpenseCard;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const ImportMappingScreen = () => {
    const navigate = useNavigate();
    
    const [mappings, setMappings] = useState([
        { id: 1, source: 'Client Name', target: 'name', options: ['name', 'first_name', 'last_name', 'company'] },
        { id: 2, source: 'Phone #', target: 'phone', options: ['phone', 'mobile', 'work_phone', 'fax'] },
        { id: 3, source: 'Home Address', target: 'address_line_1', options: ['address_line_1', 'city', 'postal_code', 'Ignore Field'] },
        { id: 4, source: 'Notes / History', target: 'description', options: ['description', 'tags', 'internal_notes', 'Ignore Field'], uncertain: true }
    ]);

    const handleMappingChange = (id, newTarget) => {
        setMappings(mappings.map(m => m.id === id ? { ...m, target: newTarget, uncertain: false } : m));
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <Header 
                title="Header Mapping" 
                subtitle="Verify AI suggestions"
                icon="auto_awesome"
                onBack={() => navigate(-1)}
            />
            
            <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
                <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                        We've automatically mapped your CSV headers to CRM fields. Review the connections below before proceeding.
                    </p>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <span>Your Header</span>
                        <span>Mapped Field</span>
                    </div>

                    <div className="space-y-2">
                        {mappings.map((mapping) => (
                            <div 
                                key={mapping.id} 
                                className={`bg-white dark:bg-surface-dark border p-3 flex items-center justify-between shadow-soft rounded-xl ${
                                    mapping.uncertain 
                                        ? 'border-amber-400 border-l-4' 
                                        : 'border-gray-200 dark:border-gray-800'
                                }`}
                            >
                                <div className="flex flex-col">
                                    <span className={`text-xs font-bold mb-0.5 ${mapping.uncertain ? 'text-amber-500 text-opacity-80' : 'text-gray-500'}`}>
                                        {mapping.uncertain ? 'Uncertain Match' : 'CSV Column'}
                                    </span>
                                    <span className="text-sm font-semibold">{mapping.source}</span>
                                </div>
                                <span className="material-symbols-outlined text-gray-300">trending_flat</span>
                                <div className="w-1/2">
                                    <select 
                                        className={`w-full border-none rounded-lg text-sm font-medium focus:ring-1 py-2 px-3 ${
                                            mapping.uncertain 
                                                ? 'bg-amber-50 dark:bg-amber-900/20 focus:ring-amber-400' 
                                                : 'bg-gray-50 dark:bg-gray-800 focus:ring-primary'
                                        }`}
                                        value={mapping.target}
                                        onChange={(e) => handleMappingChange(mapping.id, e.target.value)}
                                    >
                                        {mapping.options.map(option => (
                                            <option key={option} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-500">
                        <span className="material-symbols-outlined text-lg">warning</span>
                        <span className="text-xs font-bold uppercase tracking-wider">Atomic Import Policy</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                        This import is <strong>atomic</strong>. If a single row fails validation (e.g. invalid email format), the entire batch of 142 records will be rolled back to ensure data integrity.
                    </p>
                </div>
            </main>

            <div className="bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 p-6 safe-bottom">
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={() => alert("Starting atomic import process...")}
                        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-glow transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined">upload_file</span>
                        Start Atomic Import
                    </button>
                    <button 
                        onClick={() => navigate(-1)}
                        className="w-full bg-transparent text-gray-500 dark:text-gray-400 font-semibold py-2 text-sm hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                    >
                        Cancel & Upload Different File
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ImportMappingScreen;

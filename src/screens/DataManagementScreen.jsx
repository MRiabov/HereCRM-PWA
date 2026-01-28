import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { api } from '../services/api';

const DataManagementScreen = () => {
    const navigate = useNavigate();
    const [exportQuery, setExportQuery] = useState('');
    const [exportFormat, setExportFormat] = useState('CSV');
    const [isExporting, setIsExporting] = useState(false);
    const [activity, setActivity] = useState({ imports: [], exports: [] });
    const [isLoadingActivity, setIsLoadingActivity] = useState(true);

    const fetchActivity = async () => {
        try {
            const data = await api.getDataActivity();
            setActivity(data);
        } catch (error) {
            console.error('Failed to fetch activity:', error);
        } finally {
            setIsLoadingActivity(false);
        }
    };

    useEffect(() => {
        fetchActivity();
    }, []);

    const handleGenerateExport = async () => {
        setIsExporting(true);
        try {
            await api.generateExport({
                query: exportQuery,
                format: exportFormat
            });
            // Refresh activity to show the new export request
            await fetchActivity();
            alert('Export triggered successfully! Check Recent Activity for progress.');
        } catch (error) {
            console.error('Export failed:', error);
            alert(`Export failed: ${error.message}`);
        } finally {
            setIsExporting(false);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            // In a real app, we'd upload the file and then navigate
            // For now, we simulate navigation to the mapping screen
            navigate('/import-mapping');
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <Header 
                title="Data Management" 
                subtitle="Settings & Tools"
                icon="folder"
                backButton={true}
                onBack={() => navigate(-1)}
            />
            
            <main className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6 pb-40">
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Import Data</h2>
                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">Bulk Tools</span>
                    </div>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-soft border border-gray-200 dark:border-gray-800">
                        <div className="border-2 border-dashed border-primary/30 dark:border-primary/20 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-blue-50/30 dark:bg-blue-900/10">
                            <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-sm mb-3">
                                <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">Upload your files</p>
                            <p className="text-xs text-gray-400 mt-1">Supports CSV or Excel</p>
                            <label className="mt-4 px-6 py-2 bg-primary text-white text-xs font-bold rounded-full shadow-glow cursor-pointer hover:bg-primary-dark transition-colors">
                                Browse Files
                                <input type="file" className="hidden" accept=".csv,.xlsx" onChange={handleFileChange} />
                            </label>
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Export Data</h2>
                        <button 
                            onClick={() => {
                                setExportQuery('all');
                                setExportFormat('ZIP');
                            }}
                            className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold hover:bg-primary/20 transition-colors"
                        >
                            Export Everything
                        </button>
                    </div>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-soft border border-gray-200 dark:border-gray-800 space-y-4">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-400 uppercase ml-1">Natural Language Export</label>
                            <div className="relative">
                                <textarea 
                                    className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl text-sm p-4 focus:ring-primary focus:border-primary min-h-[100px] resize-none" 
                                    placeholder="e.g., 'Export all customers in Dublin added last week' or 'all'"
                                    value={exportQuery}
                                    onChange={(e) => setExportQuery(e.target.value)}
                                ></textarea>
                                <div className="absolute bottom-3 right-3">
                                    <span className="material-symbols-outlined text-primary text-xl opacity-50">smart_toy</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {['CSV', 'Excel', 'ZIP'].map((format) => (
                                <button 
                                    key={format}
                                    onClick={() => setExportFormat(format)}
                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                                        exportFormat === format 
                                            ? 'border-primary bg-primary/5 text-primary' 
                                            : 'border-transparent bg-gray-50 dark:bg-gray-800 text-gray-400'
                                    }`}
                                >
                                    <span className="material-symbols-outlined mb-1">
                                        {format === 'CSV' ? 'csv' : format === 'Excel' ? 'table_view' : 'folder_zip'}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase">{format}</span>
                                </button>
                            ))}
                        </div>
                        <button 
                            onClick={handleGenerateExport}
                            disabled={isExporting}
                            className={`w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <span className={`material-symbols-outlined text-xl ${isExporting ? 'animate-spin' : ''}`}>
                                {isExporting ? 'sync' : 'download'}
                            </span>
                            {isExporting ? 'Generating...' : 'Generate Export'}
                        </button>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Recent Activity</h2>
                    <div className="space-y-3">
                        {isLoadingActivity ? (
                            <div className="text-center py-10">
                                <span className="material-symbols-outlined animate-spin text-primary text-3xl">sync</span>
                                <p className="text-xs text-gray-400 mt-2">Loading activity...</p>
                            </div>
                        ) : [
                            ...activity.exports.map(exp => ({ ...exp, type: 'export' })),
                            ...activity.imports.map(imp => ({ ...imp, type: 'import' }))
                        ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).length === 0 ? (
                            <div className="bg-white dark:bg-surface-dark p-8 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-center">
                                <p className="text-sm text-gray-400">No recent activity</p>
                            </div>
                        ) : [
                            ...activity.exports.map(exp => ({ ...exp, type: 'export' })),
                            ...activity.imports.map(imp => ({ ...imp, type: 'import' }))
                        ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5).map((item, idx) => (
                            <div key={`${item.type}-${item.id}`} className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-soft border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                        item.type === 'import' 
                                            ? item.status === 'completed' ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-red-50 dark:bg-red-900/20 text-red-600'
                                            : item.status === 'completed' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'bg-gray-50 dark:bg-gray-900/20 text-gray-600'
                                    }`}>
                                        <span className="material-symbols-outlined">
                                            {item.type === 'import' ? 'upload_file' : (item.status === 'completed' ? 'download_for_offline' : 'sync')}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[150px]">
                                            {item.type === 'import' ? (item.filename || 'Unknown Import') : (item.query || 'Full Data Export')}
                                        </h4>
                                        <p className="text-[10px] text-gray-400">
                                            {item.type === 'import' ? 'Import' : 'Export'} • {new Date(item.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {item.type === 'export' && item.status === 'completed' && item.public_url && (
                                        <a href={item.public_url} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-primary/10 text-primary rounded-md">
                                            <span className="material-symbols-outlined text-sm">download</span>
                                        </a>
                                    )}
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${
                                        item.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                                        item.status === 'failed' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 
                                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30'
                                    }`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full text-center text-xs font-bold text-primary py-2">View All Activity</button>
                </section>
            </main>
        </div>
    );
};

export default DataManagementScreen;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import Header from '../components/Header';

const WAGE_MODELS = [
    { id: 'hourly_per_job', label: 'Hourly (Job)' },
    { id: 'commission', label: 'Commission' },
    { id: 'hourly_per_shift', label: 'Hourly (Shift)' },
    { id: 'fixed_daily', label: 'Fixed Daily' }
];

const EmployeeSettingsScreen = () => {
    const navigate = useNavigate();
    const { isSingleUserBusiness } = useSettings();
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [businessInfo, setBusinessInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    
    // Form state
    const [wageModel, setWageModel] = useState('hourly_per_job');
    const [rate, setRate] = useState(0);
    const [taxRate, setTaxRate] = useState(0);
    const [allowExpenses, setAllowExpenses] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [empData, info] = await Promise.all([
                api.listEmployees(),
                api.getBusinessInfo()
            ]);
            
            setEmployees(empData);
            setBusinessInfo(info);
            
            if (empData.length > 0) {
                handleSelectEmployee(empData[0]);
            }
        } catch (err) {
            console.error("Failed to fetch data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectEmployee = (emp) => {
        setSelectedEmployee(emp);
        const config = emp.wage_config || {};
        setWageModel(config.model_type || 'hourly_per_job');
        setRate(config.rate_value || 0);
        setTaxRate(config.tax_withholding_rate || 0);
        setAllowExpenses(config.allow_expense_claims !== undefined ? config.allow_expense_claims : true);
    };

    const handleSave = async () => {
        if (!selectedEmployee) return;
        
        try {
            setSaving(true);
            await api.updateEmployeeWageConfig(selectedEmployee.id, {
                model_type: wageModel,
                rate_value: parseFloat(rate),
                tax_withholding_rate: parseFloat(taxRate),
                allow_expense_claims: allowExpenses
            });
            
            const updatedEmployees = employees.map(emp => {
                if (emp.id === selectedEmployee.id) {
                    return {
                        ...emp,
                        wage_config: {
                            model_type: wageModel,
                            rate_value: parseFloat(rate),
                            tax_withholding_rate: parseFloat(taxRate),
                            allow_expense_claims: allowExpenses
                        }
                    };
                }
                return emp;
            });
            setEmployees(updatedEmployees);
            alert("Settings saved successfully!");
        } catch (err) {
            console.error("Failed to save settings:", err);
            alert("Failed to save settings: " + err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col h-full bg-background-light dark:bg-background-dark items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    const isAtSeatLimit = businessInfo?.seat_count <= businessInfo?.employee_count;

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Payroll Settings" 
                subtitle="Manage team compensation" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 space-y-6 no-scrollbar">
                {/* Employees Section */}
                <section className="space-y-3">
                    <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-2">Employees</h2>
                    
                    {employees.length > 0 ? (
                        <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-soft overflow-hidden border border-gray-100 dark:border-gray-800">
                            <div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-60 overflow-y-auto">
                                {employees.map(emp => (
                                    <button 
                                        key={emp.id}
                                        onClick={() => handleSelectEmployee(emp)}
                                        className={`w-full flex items-center justify-between p-4 transition-colors ${selectedEmployee?.id === emp.id ? 'bg-primary/5 dark:bg-primary/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base ${selectedEmployee?.id === emp.id ? 'bg-blue-100 dark:bg-blue-900 text-primary' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                                                {emp.name?.charAt(0) || '?'}
                                            </div>
                                            <div className="text-left">
                                                <p className={`font-bold text-sm ${selectedEmployee?.id === emp.id ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                                    {emp.name} {emp.id === businessInfo?.owner_id ? '(You)' : ''}
                                                </p>
                                                <p className={`text-xs ${selectedEmployee?.id === emp.id ? 'text-primary font-semibold' : 'text-gray-400 font-medium'}`}>
                                                    {emp.wage_config ? (
                                                        emp.wage_config.model_type === 'commission' 
                                                            ? `${emp.wage_config.rate_value}% Commission`
                                                            : `$${emp.wage_config.rate_value}/hr (${emp.wage_config.model_type.split('_').pop()})`
                                                    ) : 'Configure payroll...'}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="material-icons-round text-primary">{selectedEmployee?.id === emp.id ? 'expand_more' : 'chevron_right'}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 text-center space-y-4 border border-dashed border-gray-200 dark:border-gray-700">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
                                <span className="material-icons-round text-3xl text-gray-400">people_outline</span>
                            </div>
                            <div className="space-y-1">
                                <p className="font-bold text-gray-900 dark:text-white">No employees found</p>
                                <p className="text-sm text-gray-500">Invite your team to start managing payroll.</p>
                            </div>
                            <button 
                                onClick={() => navigate('/settings/invite')}
                                className="text-primary font-bold text-sm hover:underline"
                            >
                                Invite Team Member
                            </button>
                        </div>
                    )}

                    {isSingleUserBusiness && businessInfo?.seat_count === 1 && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 flex gap-3 items-start border border-blue-100 dark:border-blue-800/30">
                            <span className="material-icons-round text-blue-600 mt-0.5">info</span>
                            <div className="space-y-2">
                                <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                                    You are currently on a <strong>single-seat plan</strong>. Buy more seats to add team members and manage their payroll settings.
                                </p>
                                <button 
                                    onClick={() => navigate('/settings/billing')}
                                    className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    UPGRADE PLAN
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* Configuration Section */}
                {selectedEmployee && (
                    <>
                        <section className="space-y-4">
                            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-2">
                                Wage Configuration: {selectedEmployee.name.split(' ')[0]}
                            </h2>
                            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-soft p-5 border border-gray-100 dark:border-gray-800 space-y-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 mb-3 block">WAGE MODEL</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {WAGE_MODELS.map(model => (
                                            <button 
                                                key={model.id}
                                                onClick={() => setWageModel(model.id)}
                                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${wageModel === model.id ? 'border-primary bg-primary text-white' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary/50'}`}
                                            >
                                                {model.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 block" htmlFor="rate">
                                        {wageModel === 'commission' ? 'COMMISSION RATE (%)' : 'RATE ($)'}
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                                            {wageModel === 'commission' ? '%' : '$'}
                                        </span>
                                        <input 
                                            className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl py-4 pl-8 font-bold text-gray-900 dark:text-white focus:ring-primary focus:border-primary" 
                                            id="rate" 
                                            type="number" 
                                            value={rate}
                                            onChange={(e) => setRate(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="text-xs font-bold text-gray-400 block" htmlFor="tax">TAX SET ASIDE %</label>
                                        <span className="text-[10px] text-primary font-bold">Recommended: 15%</span>
                                    </div>
                                    <div className="relative">
                                        <input 
                                            className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl py-4 pl-4 pr-10 font-bold text-gray-900 dark:text-white focus:ring-primary focus:border-primary" 
                                            id="tax" 
                                            type="number" 
                                            value={taxRate}
                                            onChange={(e) => setTaxRate(e.target.value)}
                                        />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">%</span>
                                    </div>
                                    <p className="text-[10px] text-gray-400 leading-tight">Amount automatically calculated for 1099 tax reserves.</p>
                                </div>

                                <div className="flex items-center justify-between py-2 border-t border-gray-100 dark:border-gray-800 pt-4">
                                    <div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-white">Allow Expense Claims</p>
                                        <p className="text-[11px] text-gray-500">Employee can submit materials/gas</p>
                                    </div>
                                    <div className="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                                        <label htmlFor="toggle" className="flex items-center cursor-pointer">
                                            <div className="relative">
                                                <input 
                                                    type="checkbox" 
                                                    id="toggle" 
                                                    className="sr-only" 
                                                    checked={allowExpenses}
                                                    onChange={() => setAllowExpenses(!allowExpenses)}
                                                />
                                                <div className={`block w-12 h-6 rounded-full transition-colors ${allowExpenses ? 'bg-primary' : 'bg-gray-300'}`}></div>
                                                <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${allowExpenses ? 'translate-x-6' : ''}`}></div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <div className="pt-4 pb-12">
                            <button 
                                onClick={handleSave}
                                disabled={saving}
                                className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <span className="material-icons-round">{saving ? 'sync' : 'save'}</span>
                                {saving ? 'Saving...' : 'Save Settings'}
                            </button>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
};

export default EmployeeSettingsScreen;

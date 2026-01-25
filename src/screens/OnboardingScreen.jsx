import React, { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
// import { api } from '../services/api';

const OnboardingScreen = () => {
    const { user } = useUser();
    const [step, setStep] = useState('choose'); // 'choose', 'create', 'join'
    const [businessName, setBusinessName] = useState('');
    const [inviteCode, setInviteCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCreateBusiness = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            // Placeholder: Backend needs to handle this and update clerk metadata
            // For now we simulate success and reload to trigger App.jsx check
            console.log("Creating business:", businessName);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            // In a real app, this would call api.createBusiness and then the backend would update Clerk metadata.
            // When metadata updates, Clerk will eventually re-sync, but for now we might need to tell the user to wait or reload.
            window.location.reload(); 
        } catch (err) {
            setError(err.message || 'Failed to create business');
        } finally {
            setLoading(false);
        }
    };

    const handleJoinBusiness = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            console.log("Joining business with code:", inviteCode);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            // In a real app, this would call api.joinBusiness.
            window.location.reload();
        } catch (err) {
            setError(err.message || 'Failed to join business');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark p-6 min-h-screen">
            <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
                <div className="text-center mb-12">
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-primary">
                        <span className="material-icons-round text-4xl">business</span>
                    </div>
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Welcome to HereCRM</h1>
                    <p className="text-gray-500 dark:text-gray-400">Let's get your business set up.</p>
                </div>

                {step === 'choose' && (
                    <div className="space-y-4">
                        <button 
                            onClick={() => setStep('create')}
                            className="w-full p-6 bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 text-left hover:border-primary transition-colors group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <span className="material-icons-round">add_business</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Create a New Business</h3>
                                    <p className="text-xs text-gray-500">Set up a new workspace for your team.</p>
                                </div>
                            </div>
                        </button>

                        <button 
                            onClick={() => setStep('join')}
                            className="w-full p-6 bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 text-left hover:border-primary transition-colors group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <span className="material-icons-round">group_add</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Join a Business</h3>
                                    <p className="text-xs text-gray-500">I have an invitation code from my manager.</p>
                                </div>
                            </div>
                        </button>
                    </div>
                )}

                {step === 'create' && (
                    <form onSubmit={handleCreateBusiness} className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Business Name</label>
                            <input 
                                type="text"
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                className="w-full p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                                placeholder="e.g. Acme Plumbing Co."
                                required
                                autoFocus
                            />
                        </div>
                        {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
                        <div className="flex gap-3">
                            <button 
                                type="button"
                                onClick={() => setStep('choose')}
                                className="flex-1 py-4 text-gray-500 font-bold hover:text-gray-700 dark:hover:text-gray-300"
                            >
                                Back
                            </button>
                            <button 
                                type="submit"
                                disabled={loading}
                                className="flex-[2] bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Creating...' : 'Create Business'}
                            </button>
                        </div>
                    </form>
                )}

                {step === 'join' && (
                    <form onSubmit={handleJoinBusiness} className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Invitation Code</label>
                            <input 
                                type="text"
                                value={inviteCode}
                                onChange={(e) => setInviteCode(e.target.value)}
                                className="w-full p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white text-center text-2xl font-black tracking-widest uppercase"
                                placeholder="XXXXXX"
                                required
                                autoFocus
                            />
                        </div>
                        {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
                        <div className="flex gap-3">
                            <button 
                                type="button"
                                onClick={() => setStep('choose')}
                                className="flex-1 py-4 text-gray-500 font-bold hover:text-gray-700 dark:hover:text-gray-300"
                            >
                                Back
                            </button>
                            <button 
                                type="submit"
                                disabled={loading}
                                className="flex-[2] bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Joining...' : 'Join Business'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default OnboardingScreen;

import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const InviteEmployeeScreen = () => {
    const { settings, loading } = useSettings();
    const navigate = useNavigate();
    const [copied, setCopied] = useState(false);

    const inviteCode = settings?.invite_code || 'XXXXXX';
    const seatCount = settings?.seat_count || 1;
    const employeeCount = settings?.employee_count || 1;
    const remainingSeats = Math.max(0, seatCount - employeeCount);

    const handleCopy = () => {
        navigator.clipboard.writeText(inviteCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Join my team on HereCRM',
                text: `Join our business on HereCRM using this invitation code: ${inviteCode}`,
                url: window.location.origin
            }).catch(console.error);
        } else {
            handleCopy();
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Invite Employees" 
                subtitle="Expand Your Team" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-32">
                <div className="max-w-md mx-auto space-y-8">
                    
                    {/* Status Card */}
                    <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-soft border border-gray-100 dark:border-gray-800 text-center space-y-4">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                            <span className="material-icons-round text-4xl">person_add</span>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Ready to Grow?</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                You have {remainingSeats} {remainingSeats === 1 ? 'seat' : 'seats'} available for new employees.
                            </p>
                        </div>
                        
                        <div className="flex justify-center gap-8 py-2">
                            <div className="text-center">
                                <p className="text-2xl font-black text-gray-900 dark:text-white">{seatCount}</p>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Seats</p>
                            </div>
                            <div className="w-px h-10 bg-gray-100 dark:bg-gray-800 my-auto"></div>
                            <div className="text-center">
                                <p className="text-2xl font-black text-primary">{employeeCount}</p>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Team</p>
                            </div>
                        </div>
                    </div>

                    {/* Invite Code Section */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Your Invitation Code</h3>
                        <div className="bg-white dark:bg-surface-dark p-2 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-center gap-2">
                            <div className="flex-1 text-center py-4 bg-gray-50 dark:bg-background-dark/50 rounded-xl">
                                <span className="text-3xl font-black tracking-[0.2em] text-gray-900 dark:text-white uppercase">
                                    {inviteCode}
                                </span>
                            </div>
                            <button 
                                onClick={handleCopy}
                                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${copied ? 'bg-green-500 text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                            >
                                <span className="material-icons-round">{copied ? 'check' : 'content_copy'}</span>
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center px-4 leading-relaxed">
                            Share this code with your employees. They can enter it during sign-up to join your business automatically.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-1 gap-3">
                        <button 
                            onClick={handleShare}
                            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-round">share</span>
                            Share Invitation Code
                        </button>
                        
                        <button 
                            onClick={() => navigate('/settings/billing')}
                            className="w-full bg-white dark:bg-surface-dark text-gray-700 dark:text-white border border-gray-200 dark:border-gray-700 font-bold py-4 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-round">add_circle_outline</span>
                            Purchase More Seats
                        </button>
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/20 flex gap-3">
                        <span className="material-icons-round text-blue-500">info</span>
                        <div className="flex-1">
                            <p className="text-xs text-blue-700 dark:text-blue-400 font-medium leading-relaxed">
                                Employees will have access to the business schedule, clients, and chat, but cannot access billing or critical workflow settings.
                            </p>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default InviteEmployeeScreen;

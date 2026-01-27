import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClerk } from '@clerk/clerk-react';
import { useSettings } from '../context/SettingsContext';
import { api } from '../services/api';
import Header from '../components/Header';

const SettingsScreen = () => {
    const navigate = useNavigate();
    const { openUserProfile, signOut, user } = useClerk();
    const { settings, integrations, fetchIntegrations, isDevMode, mockMultiUser } = useSettings();
    const [isDark, setIsDark] = useState(false);

    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    const hasAvailableSeats = (settings?.seat_count || 0) > (settings?.employee_count || 0);
    const isGoogleConnected = integrations?.google_calendar?.connected;

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
        // Refresh integrations on mount to ensure status is up to date
        if (fetchIntegrations) fetchIntegrations();
    }, []);

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
        setIsDark(document.documentElement.classList.contains('dark'));
    };

    const handleSignOut = async () => {
        await signOut();
        navigate('/sign-in');
    };

    const handleGoogleCalendarAction = async () => {
        if (isGoogleConnected) {
            if (!window.confirm("Disconnect Google Calendar? Future jobs will not sync.")) return;
            try {
                await api.disconnectGoogleCalendar();
                await fetchIntegrations();
            } catch (err) {
                console.error("Failed to disconnect Google Calendar:", err);
                alert("Failed to disconnect Google Calendar.");
            }
        } else {
            try {
                const successUrl = window.location.href;
                const { auth_url } = await api.getGoogleCalendarAuthUrl(successUrl);
                window.location.href = auth_url;
            } catch (err) {
                console.error("Failed to get Google Auth URL:", err);
                alert("Failed to initiate Google Calendar connection.");
            }
        }
    };

    const handleResetDB = async () => {
        if (!window.confirm("CRITICAL: This will DELETE all data and reset the database to demo state. Continue?")) return;
        try {
            const result = await api.resetDB();
            alert(result.message || "Database reset successfully.");
            window.location.reload(); // Reload to refresh all state
        } catch (err) {
            console.error("Database reset failed:", err);
            alert("Database reset failed: " + err.message);
        }
    };

    const sections = [
        {
            title: "Profile",
            items: [
                {
                    id: "account-preferences",
                    title: "Login & Security",
                    subtitle: "Manage your authentication settings",
                    icon: "manage_accounts",
                    color: "text-blue-600",
                    bgColor: "bg-blue-50 dark:bg-blue-900/20",
                    onClick: () => openUserProfile()
                },
                {
                    id: "dark-mode",
                    title: "Dark Mode",
                    subtitle: isDark ? "On" : "Off",
                    icon: isDark ? "dark_mode" : "light_mode",
                    color: "text-purple-600",
                    bgColor: "bg-purple-50 dark:bg-purple-900/20",
                    onClick: toggleTheme,
                    isToggle: true
                }
            ]
        },
        isAtLeastManager && {
            title: "Operations",
            items: [
                isOwner && {
                    id: "workflow",
                    title: "Workflow Settings",
                    subtitle: "Tailor the app to your business",
                    icon: "settings_suggest",
                    color: "text-indigo-600",
                    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
                    onClick: () => navigate("/settings/workflow")
                },
                {
                    id: "catalog",
                    title: "Service Catalog",
                    subtitle: "Manage your services and pricing",
                    icon: "inventory_2",
                    color: "text-orange-600",
                    bgColor: "bg-orange-50 dark:bg-orange-900/20",
                    onClick: () => navigate("/catalog")
                },
                {
                    id: "employees",
                    title: "Employees",
                    subtitle: "Manage your team members",
                    icon: "people",
                    color: "text-blue-600",
                    bgColor: "bg-blue-50 dark:bg-blue-900/20",
                    onClick: () => navigate("/settings/employees")
                },
                hasAvailableSeats && {
                    id: "invite",
                    title: "Invite Team",
                    subtitle: "Add new employees to your business",
                    icon: "person_add",
                    color: "text-emerald-600",
                    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
                    onClick: () => navigate("/settings/invite")
                },
                {
                    id: "data-management",
                    title: "Data Management",
                    subtitle: "Import and Export customer data",
                    icon: "storage",
                    color: "text-blue-600",
                    bgColor: "bg-blue-50 dark:bg-blue-900/20",
                    onClick: () => navigate("/settings/data-management")
                },
                {
                    id: "marketing",
                    title: "Marketing",
                    subtitle: "Campaigns & Broadcasts",
                    icon: "campaign",
                    color: "text-pink-600",
                    bgColor: "bg-pink-50 dark:bg-pink-900/20",
                    onClick: () => navigate("/marketing")
                }
            ].filter(Boolean)
        },
        isAtLeastManager && {
            title: "Accounting",
            items: [
                {
                    id: "accounting",
                    title: "Accounting Settings",
                    subtitle: "Manage taxes and integrations",
                    icon: "euro",
                    color: "text-emerald-600",
                    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
                    onClick: () => navigate("/settings/accounting")
                }
            ]
        },
        isAtLeastManager && {
            title: "Automatic Followups",
            items: [
                {
                    id: "invoices",
                    title: "Automatic Messaging",
                    subtitle: "Manage automated message triggers",
                    icon: "bolt",
                    color: "text-purple-600",
                    bgColor: "bg-purple-50 dark:bg-purple-900/20",
                    onClick: () => navigate("/settings/automatic-messaging")
                }
            ]
        },
        {
            title: "Integrations",
            items: [
                {
                    id: "google-calendar",
                    title: "Google Calendar",
                    subtitle: isGoogleConnected 
                        ? (integrations.google_calendar.email ? `Connected (${integrations.google_calendar.email})` : "Connected") 
                        : "Sync your jobs with Google Calendar",
                    icon: "calendar_month",
                    color: isGoogleConnected ? "text-green-600" : "text-blue-500",
                    bgColor: isGoogleConnected ? "bg-green-50 dark:bg-green-900/20" : "bg-blue-50 dark:bg-blue-900/20",
                    onClick: handleGoogleCalendarAction
                }
            ].filter(Boolean)
        },
        isOwner && {
            title: "Billing",
            items: [
                {
                    id: "billing",
                    title: "Billing",
                    subtitle: "Manage your subscription & payments",
                    icon: "payments",
                    color: "text-emerald-600",
                    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
                    onClick: () => navigate("/settings/billing")
                }
            ]
        },
        isDevMode && {
            title: "Developer Settings",
            items: [
                {
                    id: "reset-db",
                    title: "Reset Database",
                    subtitle: "Delete all data and populate with demo set",
                    icon: "restart_alt",
                    color: "text-red-600",
                    bgColor: "bg-red-50 dark:bg-red-900/20",
                    onClick: handleResetDB
                },
                {
                    id: "mock-multi-user",
                    title: "Mock Multi-User Business",
                    subtitle: "Simulate employees for Dispatch/Ledger testing",
                    icon: "terminal",
                    color: "text-red-600",
                    bgColor: "bg-red-50 dark:bg-red-900/20",
                    onClick: () => {
                        mockMultiUser();
                        alert("Mock employees added. Tabs will now show Dispatch/Payroll.");
                    }
                }
            ]
        }
    ].filter(Boolean);

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Settings" 
                subtitle="Manage your business preferences" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-12">
                <div className="max-w-md mx-auto space-y-8">
                    {sections.map((section, idx) => (
                        <div key={idx} className="space-y-3">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">{section.title}</h2>
                            <div className="space-y-2">
                                {section.items.map(item => (
                                    <button 
                                        key={item.id}
                                        onClick={item.onClick}
                                        className="w-full bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/30 transition-all flex items-center gap-4 group text-left active:scale-[0.98]"
                                    >
                                        <div className={`w-12 h-12 ${item.bgColor} ${item.color} rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                                            <span className="material-icons-round text-2xl">{item.icon}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">{item.title}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{item.subtitle}</p>
                                        </div>
                                        {item.isToggle ? (
                                            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isDark ? 'bg-primary' : 'bg-gray-300'}`}>
                                                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${isDark ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                            </div>
                                        ) : (
                                            <span className="material-icons-round text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">chevron_right</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
                        <button 
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20 transition-all active:scale-[0.98]"
                        >
                            <div className="w-12 h-12 bg-white dark:bg-surface-dark rounded-xl flex items-center justify-center shadow-sm">
                                <span className="material-icons-round">logout</span>
                            </div>
                            <div className="flex-1 text-left font-bold text-base">Sign Out</div>
                            <span className="material-icons-round text-red-300 dark:text-red-800">chevron_right</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SettingsScreen;

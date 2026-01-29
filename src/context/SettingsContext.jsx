import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';
import { api, setTokenProvider } from '../services/api';

export const SettingsContext = createContext();

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};

// Helper function to fetch settings data (not exposed directly, internal use)
const getSettingsData = async () => {
    return Promise.all([
        api.getBusinessSettings(),
        api.getBusinessInfo().catch(err => {
            console.warn("Failed to fetch business info, using defaults:", err);
            return {};
        }),
        api.listEmployees().catch(err => {
            console.warn("Failed to fetch employees, using defaults:", err);
            return [];
        })
    ]);
};

// Helper function to fetch integrations data
const getIntegrationsData = async () => {
    return api.getIntegrationsStatus();
};

export const SettingsProvider = ({ children }) => {
    const { getToken, isSignedIn, isLoaded } = useAuth();
    const { user } = useUser();
    
    // E2E Mocking Logic
    const isE2E = import.meta.env.VITE_E2E_TEST_MODE === 'true';
    const effectiveUser = useMemo(() => {
        // Always respect the force-no-business flag from E2E tests, regardless of build env
        if ((window.__FORCE_NO_BUSINESS__ || window.localStorage.getItem('__FORCE_NO_BUSINESS__')) && user) {
            return {
                ...user,
                publicMetadata: {
                    ...user.publicMetadata,
                    business_id: null
                }
            };
        }

        const forceE2E = isE2E || window.__E2E_TEST_MODE__ || window.localStorage.getItem('__E2E_TEST_MODE__') === 'true';
        if (forceE2E && user) {
            return {
                ...user,
                publicMetadata: {
                    ...user.publicMetadata,
                    business_id: user.publicMetadata?.business_id || 'e2e_business_123',
                    role: user.publicMetadata?.role || 'OWNER'
                }
            };
        }
        return user;
    }, [isE2E, user]);

    const userRole = useMemo(() => {
        return effectiveUser?.publicMetadata?.role?.toUpperCase() || 
               (effectiveUser?.publicMetadata?.business_id ? 'EMPLOYEE' : null);
    }, [effectiveUser]);

    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    const [settings, setSettings] = useState({
        workflow_invoicing: 'manual',
        workflow_quoting: 'manual',
        workflow_payment_timing: 'usually_paid_on_spot',
        workflow_tax_inclusive: true,
        workflow_include_payment_terms: false,
        workflow_enable_reminders: false,
        workflow_show_whatsapp_button: false,
        workflow_pipeline_quoted_stage: true,
        workflow_job_creation_default: 'unscheduled',
        workflow_distance_unit: 'mi',
        workflow_auto_quote_followup: false,
        workflow_quote_followup_delay_hrs: 48,
        workflow_auto_review_requests: false,
        workflow_review_request_delay_hrs: 2,
        workflow_review_link: '',
        payment_link: '',
        default_city: '',
        default_country: '',
        default_tax_rate: 0.0,
        seat_count: 1,
        employee_count: 1,
        invite_code: ''
    });
    const [loading, setLoading] = useState(true);
    const [integrations, setIntegrations] = useState({
        google_calendar: { connected: false, email: null }
    });
    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState(null);

    const isDevMode = import.meta.env.VITE_DEV_MODE === 'true';

    // Register Clerk's getToken function with the API service ASAP.
    // This happens during render to avoid race conditions on page reload.
    if (isLoaded) {
        setTokenProvider(getToken);
    }

    const mockMultiUser = useCallback(() => {
        if (!isDevMode) return;
        setEmployees([
            { id: 'dev-1', name: 'Marcus Chen', role: 'TECHNICIAN', email: 'marcus@dev.com', current_latitude: 53.3498, current_longitude: -6.2603 },
            { id: 'dev-2', name: 'Sarah Miller', role: 'TECHNICIAN', email: 'sarah@dev.com', current_latitude: 53.3330, current_longitude: -6.2488 }
        ]);
    }, [isDevMode]);

    // Initialize all data in parallel
    const fetchAll = useCallback(async () => {
        try {
            setLoading(true);
            const [settingsResult, integrationsResult] = await Promise.allSettled([
                getSettingsData(),
                getIntegrationsData()
            ]);

            // Handle Settings Data
            if (settingsResult.status === 'fulfilled') {
                const [settingsData, infoData, employeesData] = settingsResult.value;
                setSettings(prev => ({
                    ...prev,
                    ...settingsData,
                    ...infoData
                }));
                setEmployees(employeesData);
            } else {
                console.error("Failed to fetch settings:", settingsResult.reason);
                setError("Failed to load settings.");
            }

            // Handle Integrations Data
            if (integrationsResult.status === 'fulfilled') {
                setIntegrations(integrationsResult.value);
            } else {
                console.warn("Failed to fetch integrations status:", integrationsResult.reason);
            }

        } finally {
            setLoading(false);
        }
    }, []);

    // Memoize fetchSettings to prevent recreating it on every render.
    // This allows it to be a stable dependency for updateSettings and useEffect.
    const fetchSettings = useCallback(async () => {
        try {
            setLoading(true);
            const [settingsData, infoData, employeesData] = await getSettingsData();
            
            setSettings(prev => ({ 
                ...prev, 
                ...settingsData, 
                ...infoData 
            }));
            setEmployees(employeesData);
        } catch (err) {
            console.error("Failed to fetch settings:", err);
            setError("Failed to load settings.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Memoize fetchIntegrations to maintain stable reference.
    const fetchIntegrations = useCallback(async () => {
        try {
            const data = await getIntegrationsData();
            setIntegrations(data);
        } catch (err) {
            console.warn("Failed to fetch integrations status:", err);
        }
    }, []);

    useEffect(() => {
        if (isLoaded) {
            // Only fetch if we have a business_id, otherwise we're in onboarding
            if (isSignedIn && (effectiveUser?.publicMetadata?.business_id)) {
                fetchAll();
            } else if (isLoaded) {
                setLoading(false);
            }
        }
    }, [isLoaded, isSignedIn, effectiveUser?.publicMetadata?.business_id, fetchAll]);

    const isSingleUserBusiness = useMemo(() => {
        return employees.length <= 1;
    }, [employees]);

    // Memoize updateSettings to prevent unnecessary re-renders in consumers that use this function.
    const updateSettings = useCallback(async (newSettings) => {
        try {
            // Optimistic update
            setSettings(prev => ({ ...prev, ...newSettings }));
            await api.updateBusinessSettings(newSettings);
            return true;
        } catch (err) {
            console.error("Failed to update settings:", err);
            // Revert on failure (reload from server)
            fetchSettings();
            throw err;
        }
    }, [fetchSettings]);

    // Memoize context value to prevent unnecessary re-renders of all consumers
    // whenever SettingsProvider re-renders (e.g. due to auth hooks updates).
    const value = useMemo(() => ({
        settings,
        integrations,
        employees,
        isSingleUserBusiness,
        isDevMode,
        loading,
        error,
        user: effectiveUser,
        userRole,
        isOwner,
        isManager,
        isAtLeastManager,
        updateSettings,
        fetchSettings,
        fetchIntegrations,
        mockMultiUser
    }), [settings, integrations, employees, isSingleUserBusiness, isDevMode, loading, error, effectiveUser, userRole, isOwner, isManager, isAtLeastManager, updateSettings, fetchSettings, fetchIntegrations, mockMultiUser]);

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};

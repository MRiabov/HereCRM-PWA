import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { api, setTokenProvider } from '../services/api';

const SettingsContext = createContext();

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};

export const SettingsProvider = ({ children }) => {
    const { getToken, isSignedIn, isLoaded } = useAuth();
    const [settings, setSettings] = useState({
        workflow_invoicing: 'manual',
        workflow_quoting: 'manual',
        workflow_payment_timing: 'usually_paid_on_spot',
        workflow_tax_inclusive: true,
        workflow_include_payment_terms: false,
        workflow_enable_reminders: false,
        invoice_payment_link: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const data = await api.getBusinessSettings();
            if (data) {
                setSettings(prev => ({ ...prev, ...data }));
            }
        } catch (err) {
            console.error("Failed to fetch settings:", err);
            setError("Failed to load settings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isLoaded) {
            setTokenProvider(getToken);
            if (isSignedIn) {
                fetchSettings();
            } else {
                setLoading(false);
            }
        }
    }, [isLoaded, isSignedIn, getToken]);

    const updateSettings = async (newSettings) => {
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
    };

    const value = {
        settings,
        loading,
        error,
        updateSettings,
        fetchSettings
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};
import React, { useEffect, useRef } from 'react';
import { GeocoderAutocomplete } from '@geoapify/geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css';

const AddressAutocomplete = ({ 
    value, 
    onChange, 
    placeholder = "Street, City, State, Zip",
    className = "",
    onSelect,
    hasIcon = true,
    inputId = "",
    inputName = ""
}) => {
    const containerRef = useRef(null);
    const autocompleteRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const apiKey = import.meta.env.VITE_GEOAPIFY_KEY;
        if (!apiKey) {
            console.error("GeoApify API key is missing. Please set VITE_GEOAPIFY_KEY in your .env file.");
            return;
        }

        // Prevent duplicate inputs by clearing container
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
        }

        const autocomplete = new GeocoderAutocomplete(
            containerRef.current,
            apiKey,
            {
                placeholder: placeholder,
                debounceDelay: 300,
                skipDetails: false,
                minLength: 3,
            }
        );

        autocompleteRef.current = autocomplete;

        if (value) {
            autocomplete.setValue(value);
        }

        autocomplete.on('select', (location) => {
            if (location) {
                const fullAddress = location.properties.formatted;
                onSelect && onSelect(location.properties);
                onChange && onChange(fullAddress);
            }
        });

        autocomplete.on('input', (val) => {
            onChange && onChange(val);
        });

        // Force autoComplete="off" and set ID/Name on the generated input
        const inputElement = containerRef.current.querySelector('input');
        if (inputElement) {
            inputElement.setAttribute('autocomplete', 'off');
            if (inputId) inputElement.id = inputId;
            if (inputName) inputElement.setAttribute('name', inputName);
        }

        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };
    }, []);

    useEffect(() => {
        if (autocompleteRef.current && value !== undefined && value !== autocompleteRef.current.getValue()) {
            autocompleteRef.current.setValue(value || '');
        }
    }, [value]);

    return (
        <div className={`geoapify-autocomplete-wrapper ${className}`}>
            <div ref={containerRef} className="autocomplete-container"></div>
            <style jsx="true">{`
                .geoapify-autocomplete-wrapper {
                    position: relative;
                    width: 100%;
                }
                .autocomplete-container {
                    position: relative;
                }
                /* Use !important to override library defaults and match standard inputs */
                .autocomplete-container .geoapify-autocomplete-input {
                    width: 100% !important;
                    padding-top: 0.875rem !important; /* py-3.5 */
                    padding-bottom: 0.875rem !important; /* py-3.5 */
                    padding-right: 2.5rem !important;
                    padding-left: ${hasIcon ? '2.75rem' : '1rem'} !important;
                    background-color: white !important;
                    border: 1px solid #e5e7eb !important; /* border-gray-200 */
                    border-radius: 1rem !important; /* rounded-xl (1rem in config) */
                    outline: none !important;
                    font-size: 1rem !important;
                    line-height: 1.5rem !important;
                    color: #111827 !important;
                    transition: all 0.2s !important;
                    box-sizing: border-box !important;
                    height: auto !important;
                }
                .dark .autocomplete-container .geoapify-autocomplete-input {
                    background-color: #1E293B !important; /* surface-dark */
                    border-color: #374151 !important; /* border-gray-700 */
                    color: white !important;
                }
                .autocomplete-container .geoapify-autocomplete-input::placeholder {
                    color: #9CA3AF !important; /* text-gray-400 */
                }
                .autocomplete-container .geoapify-autocomplete-input:focus {
                    border-color: #3b82f6 !important;
                    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2) !important;
                }
                .geoapify-autocomplete-wrapper.has-error .autocomplete-container .geoapify-autocomplete-input {
                    border-color: #EF4444 !important;
                    box-shadow: 0 0 0 1px #EF4444 !important;
                }
                .geoapify-autocomplete-wrapper.has-error .autocomplete-container .geoapify-autocomplete-input:focus {
                    border-color: #EF4444 !important;
                    box-shadow: 0 0 0 2px #EF4444 !important;
                }
                .autocomplete-container .geoapify-autocomplete-items {
                    position: absolute;
                    left: 0;
                    right: 0;
                    top: calc(100% + 4px);
                    background: white;
                    border: 1px solid #e5e7eb;
                    border-radius: 1rem;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                    z-index: 100;
                    overflow: hidden;
                }
                .dark .autocomplete-container .geoapify-autocomplete-items {
                    background: #1E293B;
                    border-color: #374151;
                }
                .autocomplete-container .geoapify-autocomplete-item {
                    padding: 0.75rem 1rem;
                    cursor: pointer;
                    font-size: 0.875rem;
                    color: #374151;
                }
                .dark .autocomplete-container .geoapify-autocomplete-item {
                    color: #d1d5db;
                }
                .autocomplete-container .geoapify-autocomplete-item:hover,
                .autocomplete-container .geoapify-autocomplete-item.active {
                    background-color: #f3f4f6;
                }
                .dark .autocomplete-container .geoapify-autocomplete-item:hover,
                .dark .autocomplete-container .geoapify-autocomplete-item.active {
                    background-color: #334155;
                }
                .autocomplete-container .geoapify-close-button {
                    top: 50% !important;
                    transform: translateY(-50%) !important;
                    right: 12px !important;
                    background-color: transparent !important;
                    height: 20px !important;
                    width: 20px !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                }
            `}</style>
        </div>
    );
};

export default AddressAutocomplete;

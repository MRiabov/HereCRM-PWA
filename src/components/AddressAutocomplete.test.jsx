import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import AddressAutocomplete from './AddressAutocomplete';
import { GeocoderAutocomplete } from '@geoapify/geocoder-autocomplete';

// Mock the library
vi.mock('@geoapify/geocoder-autocomplete', () => {
    const MockGeocoder = vi.fn(function() {
        this.on = vi.fn();
        this.setValue = vi.fn();
        this.getValue = vi.fn();
        this.off = vi.fn();
    });
    return {
        GeocoderAutocomplete: MockGeocoder
    };
});

describe('AddressAutocomplete', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.stubEnv('VITE_GEOAPIFY_KEY', 'test-key');
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllEnvs();
    });

    it('initializes GeocoderAutocomplete with correct params', () => {
        render(<AddressAutocomplete value="" onChange={() => {}} />);
        
        expect(GeocoderAutocomplete).toHaveBeenCalledWith(
            expect.any(HTMLElement),
            'test-key',
            expect.objectContaining({
                placeholder: "Street, City, State, Zip",
                debounceDelay: 300
            })
        );
    });

    it('sets initial value if provided', () => {
        const mockSetValue = vi.fn();
        GeocoderAutocomplete.mockImplementation(function() {
            this.on = vi.fn();
            this.setValue = mockSetValue;
            this.getValue = vi.fn().mockReturnValue('');
        });

        render(<AddressAutocomplete value="123 Main St" onChange={() => {}} />);
        
        expect(mockSetValue).toHaveBeenCalledWith('123 Main St');
    });

    it('updates value when prop changes', () => {
        const mockSetValue = vi.fn();
        const mockGetValue = vi.fn().mockReturnValue('');
        GeocoderAutocomplete.mockImplementation(function() {
            this.on = vi.fn();
            this.setValue = mockSetValue;
            this.getValue = mockGetValue;
        });

        const { rerender } = render(<AddressAutocomplete value="Initial" onChange={() => {}} />);
        
        mockGetValue.mockReturnValue('Initial');
        rerender(<AddressAutocomplete value="Updated" onChange={() => {}} />);
        
        expect(mockSetValue).toHaveBeenCalledWith('Updated');
    });

    it('calls onChange when a location is selected', () => {
        let selectCallback;
        const mockOn = vi.fn(function(event, cb) {
            if (event === 'select') selectCallback = cb;
        });
        
        GeocoderAutocomplete.mockImplementation(function() {
            this.on = mockOn;
            this.setValue = vi.fn();
            this.getValue = vi.fn();
        });

        const onChange = vi.fn();
        const onSelect = vi.fn();
        
        render(<AddressAutocomplete value="" onChange={onChange} onSelect={onSelect} />);
        
        const mockLocation = {
            properties: {
                formatted: '123 Verified St',
                city: 'Test City'
            }
        };
        
        // Trigger the callback
        selectCallback(mockLocation);
        
        expect(onChange).toHaveBeenCalledWith('123 Verified St');
        expect(onSelect).toHaveBeenCalledWith(mockLocation.properties);
    });
});

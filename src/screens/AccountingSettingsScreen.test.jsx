import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import AccountingSettingsScreen from './AccountingSettingsScreen';
import { SettingsContext } from '../context/SettingsContext';
import { BrowserRouter } from 'react-router-dom';

// Mock Header
vi.mock('../components/Header', () => ({
  default: ({ title }) => <div data-testid="header">{title}</div>,
}));

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
  useClerk: () => ({}),
}));

describe('AccountingSettingsScreen', () => {
  const mockUpdateSettings = vi.fn();
  const mockFetchSettings = vi.fn();

  const defaultSettings = {
    default_tax_rate: 0.135, // 13.5%
    quickbooks_connected: false,
  };

  const renderScreen = (settings = defaultSettings, isOwner = true) => {
    return render(
      <BrowserRouter>
        <SettingsContext.Provider value={{
          settings,
          loading: false,
          updateSettings: mockUpdateSettings,
          fetchSettings: mockFetchSettings,
          isOwner,
        }}>
          <AccountingSettingsScreen />
        </SettingsContext.Provider>
      </BrowserRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders correctly', () => {
    renderScreen();
    expect(screen.getByTestId('header')).toHaveTextContent('Accounting');
    expect(screen.getByLabelText(/Default Tax Rate/i)).toBeInTheDocument();
  });

  it('displays initial tax rate correctly', () => {
    renderScreen();
    // 0.135 -> 13.5
    const input = screen.getByLabelText(/Default Tax Rate/i);
    expect(input.value).toBe('13.5');
  });

  it('updates tax rate and saves', async () => {
    mockUpdateSettings.mockResolvedValue(true);
    renderScreen();

    const input = screen.getByLabelText(/Default Tax Rate/i);
    fireEvent.change(input, { target: { value: '23' } }); // 23%

    expect(input.value).toBe('23');

    const saveButton = screen.getByText('Save Preferences').closest('button');
    fireEvent.click(saveButton);

    expect(mockUpdateSettings).toHaveBeenCalledWith({ default_tax_rate: 0.23 });

    await waitFor(() => {
        expect(screen.getByText('✅ Settings saved successfully')).toBeInTheDocument();
    });
  });

  it('shows error on save failure', async () => {
    mockUpdateSettings.mockRejectedValue(new Error('Failed'));
    renderScreen();

    const saveButton = screen.getByText('Save Preferences').closest('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
        expect(screen.getByText('Failed to save tax settings.')).toBeInTheDocument();
    });
  });

  it('disables save button if not owner', () => {
    renderScreen(defaultSettings, false); // isOwner = false

    const saveButton = screen.getByText('Save Preferences').closest('button');
    expect(saveButton).toBeDisabled();
    expect(screen.getByText('Only business owners can modify accounting settings.')).toBeInTheDocument();
  });
});

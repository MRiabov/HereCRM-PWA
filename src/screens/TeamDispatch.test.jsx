import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import TeamDispatch from './TeamDispatch';
import { api } from '../services/api';
import { useAuth, useUser } from '@clerk/clerk-react';
import { useSettings } from '../context/SettingsContext';

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
  useAuth: vi.fn(),
  useUser: vi.fn(),
}));

vi.mock('../context/SettingsContext', () => ({
  useSettings: vi.fn(),
}));

vi.mock('../context/ToastContext', () => ({
  useToast: vi.fn().mockReturnValue({
    showToast: vi.fn(),
  }),
}));

// Mock API
vi.mock('../services/api', () => ({
  api: {
    listJobs: vi.fn(),
  },
}));

// Mock Header to simplify
vi.mock('../components/Header', () => ({
  default: ({ title, subtitle, rightAction }) => (
    <div data-testid="header">
      <h1>{title}</h1>
      <h2>{subtitle}</h2>
      <div data-testid="header-right">{rightAction}</div>
    </div>
  ),
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const renderWithRouter = () => {
  return render(
    <MemoryRouter>
      <TeamDispatch />
    </MemoryRouter>
  );
};

describe('TeamDispatch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ isLoaded: true, isSignedIn: true });
    useUser.mockReturnValue({ 
      isLoaded: true, 
      isSignedIn: true, 
      user: { publicMetadata: { role: 'owner' } } 
    });
    useSettings.mockReturnValue({ 
      employees: [], 
      isSingleUserBusiness: false, 
      settings: { workflow_distance_unit: 'mi' } 
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders loading state initially', async () => {
    // API call that doesn't resolve immediately
    api.listJobs.mockReturnValue(new Promise(() => {}));
    
    renderWithRouter();
    
    expect(document.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('renders error state on API failure', async () => {
    api.listJobs.mockRejectedValue(new Error('Failed to fetch'));
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch')).toBeInTheDocument();
    });
    expect(screen.getByText('Retry')).toBeInTheDocument();
  });

  it('renders empty state when no jobs', async () => {
    api.listJobs.mockResolvedValue([]);
    
    renderWithRouter();
    
    await waitFor(() => {
      // The component checks isToday(selectedDate), and since selectedDate defaults to new Date() which is today,
      // it should display "schedule for today".
      // However, if the component logic changed to show "schedule for {date}", we match that.
      expect(screen.getByText(/No jobs scheduled for today/)).toBeInTheDocument();
    });
  });

  it('fetches jobs for the selected date using local date string', async () => {
    // Mock user being a manager to avoid early returns if logic checks that
    // The default mock already sets user role to 'owner' (manager)

    // Clear previous calls
    api.listJobs.mockClear();
    api.listJobs.mockResolvedValue([]);

    api.listJobs.mockResolvedValue([]);

    // We only fake Date to avoid breaking waitFor which relies on timers
    vi.useFakeTimers({ toFake: ['Date'] });
    const mockDate = new Date('2023-10-15T12:00:00'); // Selected date
    vi.setSystemTime(mockDate);

    renderWithRouter();

    // Verify it fetches for "2023-10-15"
    // The previous bug was fetching "2023-10-15" if UTC matched, but if we were in a timezone 
    // where local today != UTC today, it failed.
    // The new logic strictly uses local date parts.
    // With system time mocked, getFullYear() etc will work on that time.
    
    // Check if called with correct args
    await waitFor(() => {
        expect(api.listJobs).toHaveBeenCalledWith(expect.objectContaining({
            date_from: '2023-10-15',
            date_to: '2023-10-15'
        }));
    });

    vi.useRealTimers();
  });

  it('renders assigned jobs for multiple employees', async () => {
    const mockJobs = [
      {
        id: '1',
        description: 'Fix Sink',
        scheduled_at: new Date(new Date().setHours(9, 0, 0)).toISOString(),
        estimated_duration: 60,
        status: 'PENDING',
        employee: { id: 'emp-1', name: 'John Doe' },
        customer: { name: 'Alice' },
        location: '123 Main St'
      },
      {
        id: '2',
        description: 'Install Heater',
        scheduled_at: new Date(new Date().setHours(10, 0, 0)).toISOString(),
        estimated_duration: 120,
        status: 'IN_PROGRESS',
        employee: { id: 'emp-2', name: 'Jane Smith' },
        customer: { name: 'Bob' },
        location: '456 Oak St'
      }
    ];
    api.listJobs.mockResolvedValue({ jobs: mockJobs });
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });

    // Check status labels
    expect(screen.getByText(/Next: Fix Sink/)).toBeInTheDocument();
    expect(screen.getByText(/On Job · Install Heater/)).toBeInTheDocument();
    
    // Check technician count in header
    expect(screen.getByText('2 Technicians Active')).toBeInTheDocument();
  });

  it('renders unassigned jobs section', async () => {
    const user = userEvent.setup();
    const mockJobs = [
      {
        id: '1',
        description: 'Assigned Job',
        status: 'PENDING',
        employee: { id: 'real-emp-1', name: 'Real Employee' },
        location: '123 Main St'
      },
      {
        id: '3',
        description: 'Emergency Leak',
        status: 'PENDING',
        employee: null,
        location: '789 Pine St'
      }
    ];
    api.listJobs.mockResolvedValue({ jobs: mockJobs });
    
    renderWithRouter();
    
    // Wait for the assigned employee to show up first
    await screen.findByText('Real Employee');
    
    // Now Unassigned Jobs should be visible
    expect(await screen.findByText('Unassigned Jobs')).toBeInTheDocument();
    expect(screen.getByText('Emergency Leak')).toBeInTheDocument();
  });

  it('opens job details modal when clicking on a job segment', async () => {
    const user = userEvent.setup();
    // We need to provide jobs that will be grouped and rendered in segments
    const startTime = new Date();
    startTime.setHours(9, 0, 0);
    
    const mockJobs = [
      {
        id: '1',
        description: 'Service AC',
        scheduled_at: startTime.toISOString(),
        estimated_duration: 60,
        status: 'PENDING',
        employee: { id: 'emp-1', name: 'John Doe' },
        customer: { name: 'Charlie' },
        location: '789 Elm St'
      }
    ];
    api.listJobs.mockResolvedValue({ jobs: mockJobs });
    
    renderWithRouter();
    
    await screen.findByText('John Doe');

    // The job segment has the bg-status-job class. 
    // Since we mock the layout, we'll look for the div with that class.
    const jobSegment = screen.getByTestId('job-segment');
    expect(jobSegment).toBeInTheDocument();
    
    await user.click(jobSegment);
    
    // Modal should appear
    expect(await screen.findByText('Charlie')).toBeInTheDocument();
    expect(screen.getByText('Service AC')).toBeInTheDocument();
    expect(screen.getByText('789 Elm St')).toBeInTheDocument();
    
    // Modal button
    const viewButton = screen.getByText('View in Schedule');
    await user.click(viewButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/schedule');
  });

  it('navigates to map view', async () => {
    api.listJobs.mockResolvedValue([]);
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByTestId('header-right')).toBeInTheDocument();
    });
    
    const mapButtons = screen.getAllByText('map');
    fireEvent.click(mapButtons[0]); // Header map button
    
    expect(mockNavigate).toHaveBeenCalledWith('/dispatch/map');
  });

  it('navigates to route optimization', async () => {
    api.listJobs.mockResolvedValue([]);
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByTestId('header-right')).toBeInTheDocument();
    });
    
    const optimizeButton = screen.getByTitle('Optimize Routes');
    fireEvent.click(optimizeButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/route-preview');
  });
});

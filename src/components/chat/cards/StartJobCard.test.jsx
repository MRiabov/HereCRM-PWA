import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StartJobCard from './StartJobCard';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
    BrowserRouter: ({ children }) => <div>{children}</div>
}));

describe('StartJobCard', () => {
    const mockData = {
        job_id: '123',
        customer_name: 'John Doe',
        address: '123 Main St',
        time: '10:00 AM'
    };
    const mockOnExecute = vi.fn();

    it('renders job details', () => {
        render(<StartJobCard data={mockData} onExecute={mockOnExecute} />);

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('123 Main St')).toBeInTheDocument();
        expect(screen.getByText('10:00 AM')).toBeInTheDocument();
        expect(screen.getByText('Start Job Now')).toBeInTheDocument();
    });

    it('calls onExecute with correct data when Start Job is clicked', () => {
        render(<StartJobCard data={mockData} onExecute={mockOnExecute} />);

        fireEvent.click(screen.getByText('Start Job Now'));

        expect(mockOnExecute).toHaveBeenCalledWith('StartJobTool', {
            job_id: '123',
            status: 'IN_PROGRESS',
            ...mockData
        });
    });

    it('renders executed state', () => {
        render(<StartJobCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);

        expect(screen.getByText('Job Started')).toBeInTheDocument();
        expect(screen.getByText('Job Status Updated')).toBeInTheDocument();
        expect(screen.queryByText('Start Job Now')).not.toBeInTheDocument();
    });

    it('navigates to job details when View Job Details is clicked', () => {
        render(<StartJobCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);

        fireEvent.click(screen.getByText('View Job Details'));

        expect(mockNavigate).toHaveBeenCalledWith('/jobs/123/edit');
    });
});

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LocateEmployeeCard from './LocateEmployeeCard';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
    BrowserRouter: ({ children }) => <div>{children}</div>
}));

describe('LocateEmployeeCard', () => {
    const mockData = {
        employee_id: '99',
        employee_name: 'Mike Tech',
        latitude: 40.7128,
        longitude: -74.0060
    };
    const mockOnExecute = vi.fn();

    it('renders employee name', () => {
        render(<LocateEmployeeCard data={mockData} onExecute={mockOnExecute} />);
        expect(screen.getByText('Mike Tech')).toBeInTheDocument();
    });

    it('renders map image when coordinates are present', () => {
        render(<LocateEmployeeCard data={mockData} onExecute={mockOnExecute} />);
        const img = screen.getByAltText('Location Map');
        expect(img).toBeInTheDocument();
        expect(img.src).toContain('static-maps.yandex.ru');
    });

    it('navigates to map when button is clicked', () => {
        render(<LocateEmployeeCard data={mockData} onExecute={mockOnExecute} />);

        fireEvent.click(screen.getByText('Open Dispatch Map'));
        expect(mockNavigate).toHaveBeenCalledWith('/dispatch/map');
    });

    it('navigates to map when map image is clicked', () => {
        render(<LocateEmployeeCard data={mockData} onExecute={mockOnExecute} />);

        // Find the div wrapping the image that has the onClick
        // Since we can't click the div easily by role, we find the image and click its parent
        const img = screen.getByAltText('Location Map');
        fireEvent.click(img.closest('div'));

        expect(mockNavigate).toHaveBeenCalledWith('/dispatch/map');
    });

    it('renders placeholder when coordinates are missing', () => {
        const dataNoCoords = { ...mockData, latitude: null, longitude: null };
        render(<LocateEmployeeCard data={dataNoCoords} onExecute={mockOnExecute} />);

        expect(screen.getByText('View team locations on the interactive map.')).toBeInTheDocument();
        expect(screen.queryByAltText('Location Map')).not.toBeInTheDocument();
    });
});

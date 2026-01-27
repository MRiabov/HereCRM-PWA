import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ExportQueryCard from './ExportQueryCard';

describe('ExportQueryCard', () => {
    const mockData = {
        fileName: 'export.csv',
        fileSize: '15 KB',
        count: 42,
        downloadUrl: '/api/v1/download/export.csv'
    };

    it('renders correctly', () => {
        render(<ExportQueryCard data={mockData} />);
        
        expect(screen.getByText('Export Ready')).toBeInTheDocument();
        expect(screen.getByText('export.csv')).toBeInTheDocument();
        expect(screen.getByText(/42/i)).toBeInTheDocument();
        expect(screen.getByText(/records/i)).toBeInTheDocument();
        
        const link = screen.getByText('Download CSV').closest('a');
        expect(link).toHaveAttribute('href', expect.stringContaining('/api/v1/download/export.csv'));
    });
});

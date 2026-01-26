import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

// Mock navigation
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

// Mock sub-components
vi.mock('./ProfileButton', () => ({
    default: () => <div data-testid="profile-button">Profile</div>
}));

vi.mock('./BackendHealthAlert', () => ({
    default: () => <div data-testid="health-alert">Health</div>
}));

const renderHeader = (props = {}) => {
    return render(
        <MemoryRouter>
            <Header {...props} />
        </MemoryRouter>
    );
};

describe('Header', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders basic title and subtitle', () => {
        renderHeader({ title: 'Test Title', subtitle: 'Test Subtitle' });
        expect(screen.getByText('Test Title')).toBeInTheDocument();
        expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
    });

    it('renders back button and handles click', () => {
        renderHeader({ title: 'Back Test', backButton: true });
        const backBtn = screen.getByText('arrow_back').closest('button');
        fireEvent.click(backBtn);
        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it('renders icon when provided', () => {
        renderHeader({ title: 'Icon Test', icon: 'home' });
        expect(screen.getByText('home')).toBeInTheDocument();
    });

    it('renders avatar when provided', () => {
        renderHeader({ title: 'Avatar Test', avatar: <div data-testid="test-avatar">AV</div> });
        expect(screen.getByTestId('test-avatar')).toBeInTheDocument();
    });

    it('renders rightAction when provided', () => {
        renderHeader({ title: 'Action Test', rightAction: <button>Action</button> });
        expect(screen.getByText('Action')).toBeInTheDocument();
    });

    it('hides profile button when showProfile is false', () => {
        renderHeader({ title: 'No Profile', showProfile: false });
        expect(screen.queryByTestId('profile-button')).not.toBeInTheDocument();
    });
});

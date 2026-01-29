import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ChatScreen from './ChatScreen';
import { api } from '../services/api';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getChatHistory: vi.fn(),
        getCustomer: vi.fn(),
        sendMessage: vi.fn(),
        updateMessage: vi.fn(),
        sendAssistantMessage: vi.fn(),
        executeToolCall: vi.fn(),
    }
}));

vi.mock('@clerk/clerk-react', () => ({
    useUser: () => ({ user: { id: 'test-user' } }),
}));

vi.mock('../components/Header', () => ({
    default: ({ title }) => <div data-testid="header">{title}</div>
}));

// Mock ChatMessage to count renders
const renderCounter = vi.fn();

vi.mock('../components/chat/ChatMessage', async (importOriginal) => {
    const React = await import('react');

    const MockChatMessage = (props) => {
        renderCounter(props.msg.id);

        if (props.isEditing) {
            return (
                <div data-testid={`message-edit-${props.msg.id}`}>
                    <input
                        value={props.editContent}
                        onChange={(e) => props.setEditContent(e.target.value)}
                        data-testid="edit-input"
                    />
                    <button onClick={() => props.onSaveEdit(props.msg.id, props.editContent)}>Save</button>
                    <button onClick={props.onCancelEdit}>Cancel</button>
                </div>
            );
        }

        return (
            <div data-testid={`message-${props.msg.id}`}>
                {props.msg.text}
                <button onClick={() => props.onStartEdit(props.msg)}>Edit</button>
            </div>
        );
    };
    // Important: wrap in React.memo to test prop stability
    return {
        default: React.memo(MockChatMessage)
    };
});

describe('ChatScreen Performance', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        renderCounter.mockClear();
    });

    it('should not re-render other messages when editing one message', async () => {
        const user = userEvent.setup();
        const customerId = '123';

        const mockHistory = [
            { id: 'msg-1', role: 'user', content: 'Message 1', timestamp: new Date().toISOString() },
            { id: 'msg-2', role: 'assistant', content: 'Message 2', timestamp: new Date().toISOString() },
            { id: 'msg-3', role: 'user', content: 'Message 3', timestamp: new Date().toISOString() },
            { id: 'msg-4', role: 'assistant', content: 'Message 4', timestamp: new Date().toISOString() },
        ];

        api.getChatHistory.mockResolvedValue(mockHistory);
        api.getCustomer.mockResolvedValue({ id: 123, name: 'Test Customer' });

        render(
            <MemoryRouter initialEntries={[`/chat/${customerId}`]}>
                <Routes>
                    <Route path="/chat/:id" element={<ChatScreen />} />
                </Routes>
            </MemoryRouter>
        );

        // Wait for initial load
        await waitFor(() => {
            expect(screen.getByText('Message 1')).toBeInTheDocument();
        });

        // Clear initial render counts
        renderCounter.mockClear();

        // Start editing Message 2
        const editButtons = screen.getAllByText('Edit');
        await user.click(editButtons[1]); // Index 1 is Message 2

        // Verify edit mode entered
        const input = await screen.findByTestId('edit-input');
        expect(input).toHaveValue('Message 2');

        // At this point, renders might have happened due to state change (editingId).
        // Message 2 should re-render (isEditing changed).
        // Others might re-render if props unstable.

        // Reset counter to measure JUST the typing effect
        renderCounter.mockClear();

        // Type a character
        await user.type(input, 'A');

        // Expected behavior:
        // Message 2 should re-render (editContent changed).
        // Messages 1, 3, 4 should NOT re-render (if optimization works).

        // Current behavior (predicted):
        // All messages re-render because onSaveEdit prop changes.

        const renders = renderCounter.mock.calls.map(c => c[0]);
        const msg2Renders = renders.filter(id => id === 'msg-2').length;
        const otherRenders = renders.filter(id => id !== 'msg-2').length;

        console.log('Renders after typing "A":', { msg2Renders, otherRenders, renders });

        // Assertions for the OPTIMIZED state
        // Message 2 should re-render (because its state changed)
        expect(msg2Renders).toBeGreaterThan(0);

        // Other messages should NOT re-render
        expect(otherRenders).toBe(0);
    });
});

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ChatScreen from './ChatScreen';
import { api } from '../services/api';
import { BrowserRouter } from 'react-router-dom';

// Mock API
vi.mock('../services/api', () => ({
    api: {
        getChatHistory: vi.fn(),
        getCustomer: vi.fn(),
        sendMessage: vi.fn(),
        sendAssistantMessage: vi.fn(),
        executeToolCall: vi.fn()
    }
}));

// Mock React Router
const mockNavigate = vi.fn();
const mockUseParams = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useParams: () => mockUseParams(),
    };
});

// Mock ChatToolCard to simplify testing
vi.mock('../components/ChatToolCard', () => ({
    default: ({ tool, data, onExecute }) => (
        <div data-testid="chat-tool-card">
            <span>Tool: {tool}</span>
            <button onClick={() => onExecute(tool, data)}>Execute Tool</button>
        </div>
    )
}));

// Mock Header to simplify testing
vi.mock('../components/Header', () => ({
    default: ({ title }) => <div data-testid="header">{title}</div>
}));

describe('ChatScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockUseParams.mockReturnValue({ id: undefined }); // Default to no ID (AI chat)
        
        // Default API mocks
        api.getChatHistory.mockResolvedValue([]);
        api.getCustomer.mockResolvedValue(null);
        api.sendMessage.mockResolvedValue({
            is_outbound: true,
            text: 'Response',
            timestamp: new Date().toISOString()
        });
        api.sendAssistantMessage.mockResolvedValue({
            text: 'AI Response',
            content: 'AI Response'
        });
    });

    it('renders loading state initially', async () => {
        mockUseParams.mockReturnValue({ id: '123' });
        // Don't resolve promises immediately to test loading state
        let resolveHistory;
        api.getChatHistory.mockReturnValue(new Promise(r => resolveHistory = r));
        
        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        expect(screen.getByTestId('header')).toBeInTheDocument();
        // Since loading state is controlled by state variable which defaults to !!id
        // and we have id='123', loading should be true.
        // However, the component sets loading=true inside useEffect again.
        // We look for the spinner
        const spinner = document.querySelector('.animate-spin'); 
        // Note: Using querySelector because spinner might not have accessible role/text
        expect(spinner).toBeInTheDocument();
        
        // Clean up promise to avoid hanging test
        await act(async () => {
            resolveHistory([]);
        });
    });

    it('renders empty state when no history (AI chat)', async () => {
        mockUseParams.mockReturnValue({ id: undefined });
        api.getChatHistory.mockResolvedValue([]);

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByText("Welcome to HereCRM! I am ready to manage your day. Just text me the details when you finish a job or need to schedule one.")).toBeInTheDocument();
        });
    });

    it('renders empty state for new customer chat', async () => {
        mockUseParams.mockReturnValue({ id: '123' });
        api.getChatHistory.mockResolvedValue([]);
        api.getCustomer.mockResolvedValue({ name: 'John Doe' });

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('No messages yet')).toBeInTheDocument();
        });
        expect(screen.getByTestId('header')).toHaveTextContent('John Doe');
    });

    it('loads and displays chat history', async () => {
        mockUseParams.mockReturnValue({ id: '123' });
        const history = [
            { role: 'user', content: 'Hello', timestamp: new Date().toISOString() },
            { role: 'assistant', content: 'Hi there', timestamp: new Date().toISOString() }
        ];
        api.getChatHistory.mockResolvedValue(history);
        api.getCustomer.mockResolvedValue({ name: 'John Doe' });

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('Hello')).toBeInTheDocument();
            expect(screen.getByText('Hi there')).toBeInTheDocument();
        });
    });

    it('sends a message to AI agent', async () => {
        mockUseParams.mockReturnValue({ id: undefined });
        api.getChatHistory.mockResolvedValue([]);
        
        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        // Wait for initial load
        await waitFor(() => expect(screen.getByPlaceholderText('Type a message...')).toBeInTheDocument());

        const input = screen.getByPlaceholderText('Type a message...');
        fireEvent.change(input, { target: { value: 'Hello AI' } });
        
        const sendButton = screen.getByText('send').closest('button');
        fireEvent.click(sendButton);

        // Optimistic update
        expect(screen.getByText('Hello AI')).toBeInTheDocument();

        await waitFor(() => {
            expect(api.sendAssistantMessage).toHaveBeenCalledWith({ message: 'Hello AI' });
        });
        
        // AI Response
        await waitFor(() => {
            expect(screen.getByText('AI Response')).toBeInTheDocument();
        });
    });

    it('sends a message to customer', async () => {
        mockUseParams.mockReturnValue({ id: '123' });
        api.getChatHistory.mockResolvedValue([]);
        api.getCustomer.mockResolvedValue({ name: 'John Doe' });
        api.sendMessage.mockResolvedValue({
            is_outbound: true,
            content: 'Response from server', // Backend returns plain content sometimes or parsed
            text: 'Response from server', // Component expects this after parsing
            timestamp: new Date().toISOString()
        });
        
        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => expect(screen.getByPlaceholderText('Type a message...')).toBeInTheDocument());

        const input = screen.getByPlaceholderText('Type a message...');
        fireEvent.change(input, { target: { value: 'Hello Customer' } });
        
        const sendButton = screen.getByText('send').closest('button');
        fireEvent.click(sendButton);

        await waitFor(() => {
            expect(api.sendMessage).toHaveBeenCalledWith({ customer_id: 123, message: 'Hello Customer' });
        });
    });

    it('handles quick suggestion clicks', async () => {
        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => expect(screen.getByText('Add Job')).toBeInTheDocument());

        fireEvent.click(screen.getByText('Add Job'));

        const input = screen.getByPlaceholderText('Type a message...');
        expect(input.value).toContain('add job for:');
    });

    it('handles file attachment simulation', async () => {
        const consoleSpy = vi.spyOn(console, 'log'); 
        
        const { container } = render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        // Wait for initial load to complete to avoid race condition where loadChat overwrites state
        await waitFor(() => {
            expect(screen.getByText(/Welcome to HereCRM/i)).toBeInTheDocument();
        });
        
        const fileInput = container.querySelector('input[type="file"]');
        const file = new File(['dummy content'], 'test.png', { type: 'image/png' });
        
        fireEvent.change(fileInput, { target: { files: [file] } });

        const message = await screen.findByText(/Attached: test\.png/, {}, { timeout: 3000 });
        expect(message).toBeInTheDocument();
        
        expect(consoleSpy).toHaveBeenCalledWith("Selected file:", "test.png");
        consoleSpy.mockRestore();
    });

    it('handles tool execution success', async () => {
        mockUseParams.mockReturnValue({ id: undefined });
        const toolMsg = {
            role: 'assistant',
            content: JSON.stringify({
                tool: 'TestTool',
                data: { foo: 'bar' },
                text: 'Please confirm'
            }),
            timestamp: new Date().toISOString()
        };
        api.getChatHistory.mockResolvedValue([toolMsg]);
        api.executeToolCall.mockResolvedValue({
            text: 'Tool Executed Successfully'
        });

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByTestId('chat-tool-card')).toBeInTheDocument();
        });

        const executeButton = screen.getByText('Execute Tool');
        fireEvent.click(executeButton);

        await waitFor(() => {
            expect(api.executeToolCall).toHaveBeenCalledWith('TestTool', { foo: 'bar' });
            expect(screen.getByText('Tool Executed Successfully')).toBeInTheDocument();
        });
    });

    it('handles tool execution failure with retry logic ("no pending tool")', async () => {
        mockUseParams.mockReturnValue({ id: undefined });
        const toolMsg = {
            role: 'assistant',
            content: JSON.stringify({
                tool: 'TestTool',
                data: { foo: 'bar' },
                text: 'Please confirm'
            }),
            timestamp: new Date().toISOString()
        };
        api.getChatHistory.mockResolvedValue([toolMsg]);
        
        // First execution fails with "no pending tool"
        api.executeToolCall.mockRejectedValueOnce(new Error('no pending tool to confirm'));
        
        // Re-proposal succeeds
        api.sendAssistantMessage.mockResolvedValue({
            content: JSON.stringify({
                tool: 'TestTool',
                data: { foo: 'bar' },
                text: 'Re-drafted'
            })
        });
        
        // Second execution succeeds
        api.executeToolCall.mockResolvedValueOnce({
            text: 'Tool Executed Successfully After Retry'
        });

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByTestId('chat-tool-card')).toBeInTheDocument();
        });

        const executeButton = screen.getByText('Execute Tool');
        fireEvent.click(executeButton);

        // Verify flow
        await waitFor(() => {
            // 1. Initial fail
            expect(api.executeToolCall).toHaveBeenCalledTimes(1);
        });

        await waitFor(() => {
             // 2. Re-proposal
             expect(api.sendAssistantMessage).toHaveBeenCalled();
        });
        
        await waitFor(() => {
            // 3. Retry execution
            expect(api.executeToolCall).toHaveBeenCalledTimes(2);
            expect(screen.getByText('Tool Executed Successfully After Retry')).toBeInTheDocument();
        });
    });

    it('handles tool execution failure without retry (generic error)', async () => {
        mockUseParams.mockReturnValue({ id: undefined });
        const toolMsg = {
            role: 'assistant',
            content: JSON.stringify({
                tool: 'TestTool',
                data: { foo: 'bar' },
                text: 'Please confirm'
            }),
            timestamp: new Date().toISOString()
        };
        api.getChatHistory.mockResolvedValue([toolMsg]);
        
        // Generic failure
        api.executeToolCall.mockRejectedValue(new Error('Generic Error'));

        render(
            <BrowserRouter>
                <ChatScreen />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByTestId('chat-tool-card')).toBeInTheDocument();
        });

        const executeButton = screen.getByText('Execute Tool');
        fireEvent.click(executeButton);

        await waitFor(() => {
            expect(screen.getByText('Error executing TestTool: Generic Error')).toBeInTheDocument();
            // Should NOT have called re-proposal
            expect(api.sendAssistantMessage).not.toHaveBeenCalled();
        });
    });
});

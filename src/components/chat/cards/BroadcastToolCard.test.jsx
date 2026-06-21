import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import BroadcastToolCard from './BroadcastToolCard';
import { api } from '../../../services/api';

// Mock API
vi.mock('../../../services/api');

// Mock EditableField as it's a custom component
vi.mock('../EditableField', () => ({
  default: ({ value, onChange, multiline, placeholder }) => (
    multiline ?
      <textarea
        data-testid="editable-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      /> :
      <input
        data-testid="editable-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
  ),
}));

describe('BroadcastToolCard', () => {
  const mockTemplates = [
    { id: 1, name: 'Template 1', body: 'Body 1', components: [] },
    { id: 2, name: 'Template 2', body: 'Body 2', components: [{ type: 'BODY', text: 'Component Body 2' }] },
  ];

  const mockOnExecute = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    api.listTemplates.mockResolvedValue(mockTemplates);
    api.previewAudience.mockResolvedValue({ count: 100 });
  });

  it('renders correctly', async () => {
    render(<BroadcastToolCard onExecute={mockOnExecute} />);

    expect(screen.getByText('Mass Marketing')).toBeInTheDocument();
    await waitFor(() => expect(api.listTemplates).toHaveBeenCalled());
  });

  it('updates recipient query and fetches count', async () => {
    render(<BroadcastToolCard onExecute={mockOnExecute} />);

    // Initial fetch should happen
    await waitFor(() => expect(api.previewAudience).toHaveBeenCalled());

    const recipientInput = screen.getAllByTestId('editable-input')[0];
    fireEvent.change(recipientInput, { target: { value: 'new query' } });

    // Wait for debounce (500ms in component)
    await waitFor(() => {
        expect(api.previewAudience).toHaveBeenCalledWith('new query', 'whatsapp');
    }, { timeout: 1000 });

    expect(screen.getByText('100 contacts')).toBeInTheDocument();
  });

  it('selects template and updates body', async () => {
    render(<BroadcastToolCard onExecute={mockOnExecute} />);

    await waitFor(() => expect(api.listTemplates).toHaveBeenCalled());

    const selects = screen.getAllByRole('combobox');
    const templateSelect = selects[1]; // Channel is first, Template is second

    fireEvent.change(templateSelect, { target: { value: '2' } });

    await waitFor(() => {
        const bodyInput = screen.getByTestId('editable-textarea');
        expect(bodyInput.value).toBe('Component Body 2');

        const inputs = screen.getAllByTestId('editable-input');
        // inputs[0] is recipient, inputs[1] is subject
        expect(inputs[1].value).toBe('Template 2');
    });
  });

  it('confirms broadcast', async () => {
    render(<BroadcastToolCard onExecute={mockOnExecute} />);

    // Fill required fields
    const inputs = screen.getAllByTestId('editable-input');
    const recipientInput = inputs[0];
    const subjectInput = inputs[1]; // Subject is 2nd input
    const bodyInput = screen.getByTestId('editable-textarea');

    fireEvent.change(recipientInput, { target: { value: 'all' } });
    fireEvent.change(subjectInput, { target: { value: 'Subject' } });
    fireEvent.change(bodyInput, { target: { value: 'Message Body' } });

    // Ensure button is not disabled
    const confirmButton = screen.getByText('Confirm Broadcast').closest('button');
    expect(confirmButton).not.toBeDisabled();

    fireEvent.click(confirmButton);

    expect(mockOnExecute).toHaveBeenCalledWith('MassEmailTool', {
        subject: 'Subject',
        body: 'Message Body',
        recipient_query: 'all',
        channel: 'whatsapp'
    });
  });

  it('shows prepared state', () => {
     const preparedData = {
         status: 'prepared',
         campaign_id: 123,
         recipient_count: 50
     };
     render(<BroadcastToolCard data={preparedData} onExecute={mockOnExecute} />);

     expect(screen.getByText('Broadcast Prepared')).toBeInTheDocument();
     expect(screen.getByText('#123')).toBeInTheDocument();

     const sendButton = screen.getByText('Send it Now').closest('button');
     fireEvent.click(sendButton);

     expect(mockOnExecute).toHaveBeenCalledWith('ExecuteBlastTool', { campaign_id: 123 });
  });

  it('shows executed state', () => {
      const executedData = {
         status: 'prepared', // Initial prop
         campaign_id: 123
      };

      const { rerender } = render(<BroadcastToolCard data={executedData} onExecute={mockOnExecute} isExecuted={true} />);

      // Update data to be executed
      const newData = { ...executedData, status: 'executed' };
      rerender(<BroadcastToolCard data={newData} onExecute={mockOnExecute} isExecuted={true} />);

      expect(screen.getByText('Broadcast Sent')).toBeInTheDocument();
  });
});

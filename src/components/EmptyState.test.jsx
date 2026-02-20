import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EmptyState from './EmptyState';

describe('EmptyState', () => {
  it('renders title and message correctly', () => {
    render(<EmptyState title="No items" message="There are no items to display." />);

    expect(screen.getByText('No items')).toBeDefined();
    expect(screen.getByText('There are no items to display.')).toBeDefined();
  });

  it('renders custom icon', () => {
    render(<EmptyState title="No items" icon="custom_icon" />);

    expect(screen.getByText('custom_icon')).toBeDefined();
  });

  it('renders action button and handles click', () => {
    const onAction = vi.fn();
    render(
      <EmptyState
        title="No items"
        actionLabel="Create Item"
        onAction={onAction}
      />
    );

    const button = screen.getByRole('button', { name: /Create Item/i });
    expect(button).toBeDefined();

    fireEvent.click(button);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('does not render action button if label or handler is missing', () => {
    render(<EmptyState title="No items" />);

    expect(screen.queryByRole('button')).toBeNull();
  });
});

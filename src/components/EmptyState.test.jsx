import React from 'react';
import { render, screen } from '@testing-library/react';
import EmptyState from './EmptyState';
import { describe, it, expect } from 'vitest';

describe('EmptyState', () => {
  it('renders title and description', () => {
    render(<EmptyState title="No items" description="Add some items" />);
    expect(screen.getByText('No items')).toBeInTheDocument();
    expect(screen.getByText('Add some items')).toBeInTheDocument();
  });

  it('renders icon', () => {
    render(<EmptyState title="No items" icon="add_circle" />);
    expect(screen.getByText('add_circle')).toBeInTheDocument();
  });

  it('renders action button', () => {
    render(
      <EmptyState
        title="No items"
        action={<button>Add Item</button>}
      />
    );
    expect(screen.getByRole('button', { name: 'Add Item' })).toBeInTheDocument();
  });
});

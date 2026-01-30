import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Skeleton from './Skeleton';

describe('Skeleton', () => {
  it('renders with default classes', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton.className).toContain('animate-pulse');
    expect(skeleton.className).toContain('bg-gray-200');
    expect(skeleton.className).toContain('rounded-lg');
  });

  it('accepts and merges additional classes', () => {
    render(<Skeleton className="w-full h-10" data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton.className).toContain('w-full');
    expect(skeleton.className).toContain('h-10');
    expect(skeleton.className).toContain('animate-pulse');
  });
});

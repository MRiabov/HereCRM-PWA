import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import JobCardSkeleton from './JobCardSkeleton';

describe('JobCardSkeleton', () => {
  it('renders without crashing', () => {
    const { container } = render(<JobCardSkeleton />);
    expect(container.firstChild).toHaveClass('flex');
    expect(container.firstChild).toHaveClass('gap-4');
  });

  it('contains multiple skeletons', () => {
    const { container } = render(<JobCardSkeleton />);
    // Check for existence of pulse animation elements
    const skeletons = container.getElementsByClassName('animate-pulse');
    expect(skeletons.length).toBeGreaterThan(5); // We have about 8 skeletons in the component
  });
});

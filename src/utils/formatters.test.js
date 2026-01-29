import { describe, it, expect } from 'vitest';
import { formatPipelineStage } from './formatters';

describe('formatPipelineStage', () => {
    it('should format snake_case to Title Case with spaces', () => {
        expect(formatPipelineStage('NOT_CONTACTED')).toBe('Not Contacted');
        expect(formatPipelineStage('follow_up_required')).toBe('Follow Up Required');
    });

    it('should handle single words', () => {
        expect(formatPipelineStage('pending')).toBe('Pending');
    });

    it('should return empty string for null or undefined', () => {
        expect(formatPipelineStage(null)).toBe('');
        expect(formatPipelineStage(undefined)).toBe('');
    });

    it('should handle already formatted strings', () => {
        expect(formatPipelineStage('Already Formatted')).toBe('Already Formatted');
    });
});

import { describe, it, expect } from "vitest";
import { calculateWages } from "./wageUtils";

describe("calculateWages", () => {
    const jobs = [
        {
            id: 1,
            status: "COMPLETED",
            value: 100,
            total_actual_duration_seconds: 3600, // 1 hour
        },
        {
            id: 2,
            status: "PENDING",
            value: 200,
            total_actual_duration_seconds: 7200, // 2 hours
        },
        {
            id: 3,
            status: "COMPLETED",
            value: 50,
            total_actual_duration_seconds: 1800, // 0.5 hours
        },
    ];

    it("calculates commission wages correctly", () => {
        const wageConfig = {
            model_type: "COMMISSION",
            rate_value: 10, // 10%
        };

        const result = calculateWages(jobs, wageConfig);
        // Completed jobs: 1 (100) + 3 (50) = 150
        // 10% of 150 = 15
        expect(result).toBe(15);
    });

    it("calculates hourly wages correctly", () => {
        const wageConfig = {
            model_type: "HOURLY_PER_JOB",
            rate_value: 20, // $20/hr
        };

        const result = calculateWages(jobs, wageConfig);
        // Completed jobs: 1 (1hr) + 3 (0.5hr) = 1.5hrs
        // 1.5 * 20 = 30
        expect(result).toBe(30);
    });

    it("returns 0 if no jobs or wage config", () => {
        expect(calculateWages([], {})).toBe(0);
        expect(calculateWages(null, {})).toBe(0);
        expect(calculateWages([], null)).toBe(0);
    });

    it("handles lowercase model type", () => {
        const wageConfig = {
            model_type: "commission",
            rate_value: 10,
        };
        const result = calculateWages(jobs, wageConfig);
        expect(result).toBe(15);
    });
});

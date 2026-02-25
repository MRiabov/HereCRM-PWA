
/**
 * Calculates total wages for an employee based on their wage configuration and completed jobs.
 *
 * @param {Array} jobs - List of job objects.
 * @param {Object} wageConfig - Wage configuration object { model_type, rate_value, ... }.
 * @returns {number} Total earnings.
 */
export const calculateWages = (jobs, wageConfig) => {
    if (!wageConfig || !jobs || jobs.length === 0) {
        return 0;
    }

    let totalEarnings = 0;

    for (const job of jobs) {
        // Only consider completed jobs
        if (job.status !== "COMPLETED") {
            continue;
        }

        const model = wageConfig.model_type?.toUpperCase();
        const rate = wageConfig.rate_value || 0;

        if (model === "COMMISSION") {
            const jobValue = job.value || 0;
            totalEarnings += jobValue * (rate / 100);
        } else if (model === "HOURLY_PER_JOB") {
            const durationSeconds = job.total_actual_duration_seconds || 0;
            // Convert seconds to hours
            const hours = durationSeconds / 3600;
            totalEarnings += hours * rate;
        }
        // HOURLY_PER_SHIFT and FIXED_DAILY require shift data which is not linked to jobs directly in the current schema context available here.
    }

    return totalEarnings;
};

/**
 * Script to trigger the database backup endpoint.
 * Designed to be run as a cron job via ts-node or similar.
 */

async function triggerBackup() {
    const baseUrl = process.env.BACKEND_URL || 'http://localhost:8000';
    const cronSecret = process.env.CRON_SECRET;
    const endpoint = `${baseUrl.replace(/\/$/, '')}/api/v1/pwa/backup/trigger`;

    if (!cronSecret) {
        console.error('ERROR: CRON_SECRET environment variable is not set');
        process.exit(1);
    }

    console.log(`Triggering backup at ${endpoint}...`);

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'X-Cron-Secret': cronSecret,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Backup failed with status ${response.status}: ${errorText}`);
        }

        const data = await response.json() as { status: string; backup_url: string };
        console.log('Backup successful!');
        console.log(`Backup URL: ${data.backup_url}`);
        
    } catch (error) {
        console.error('Failed to trigger backup:', error instanceof Error ? error.message : error);
        process.exit(1);
    }
}

// Execute
triggerBackup();

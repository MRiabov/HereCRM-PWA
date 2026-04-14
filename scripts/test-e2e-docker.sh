#!/bin/bash
set -e

# Use a unique project name to avoid clashes with other runs
PROJECT_NAME="herecrm-e2e-$(python3 -c 'import uuid; print(str(uuid.uuid4())[:8])')"
echo "Using Docker project name: $PROJECT_NAME"

# Cleanup function to run on exit
cleanup() {
    echo "Stopping E2E backend (Project: $PROJECT_NAME)..."
    docker compose -f ../HereCRM/docker-compose.e2e.yml -p "$PROJECT_NAME" down -v
}
trap cleanup EXIT

echo "Starting E2E backend..."
docker compose -f ../HereCRM/docker-compose.e2e.yml -p "$PROJECT_NAME" up -d --wait --build

# Extract the random port assigned to 8000
RAW_PORT=$(docker compose -f ../HereCRM/docker-compose.e2e.yml -p "$PROJECT_NAME" port backend-e2e 8000)
# Format is 0.0.0.0:12345 or ::...
BACKEND_PORT=$(echo "$RAW_PORT" | awk -F: '{print $NF}')

echo "E2E Backend is running at http://localhost:$BACKEND_PORT"

# Run Playwright with correct environment variables
# We configure the VITE_API_BASE_URL to point to our docker backend
# We also ensure VITE_E2E_TEST_MODE is true
export VITE_API_BASE_URL="http://localhost:$BACKEND_PORT/api/v1/pwa"
export VITE_API_URL="http://localhost:$BACKEND_PORT/api/v1/pwa"
export VITE_E2E_TEST_MODE=true

echo "Running tests against API: $VITE_API_BASE_URL"

# We need to restart the frontend dev server to pick up the new env var if strictly needed,
# BUT Playwright webServer *can* pick up these exported env vars if we run it now.
# Note: 'npm run dev' typically loads .env files which override shell env vars if not careful?
# Vite respects shell env vars over .env files usually.

npx playwright test "$@"

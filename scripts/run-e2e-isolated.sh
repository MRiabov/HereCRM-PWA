#!/bin/bash
set -e

# Function to find a free port
find_free_port() {
    python3 -c 'import socket; s=socket.socket(); s.bind(("", 0)); print(s.getsockname()[1]); s.close()'
}

# Find free ports for frontend and backend if not already set
if [ -z "$BACKEND_PORT" ]; then
    BACKEND_PORT=$(find_free_port)
    export BACKEND_PORT
    echo "Using random BACKEND_PORT: $BACKEND_PORT"
fi

if [ -z "$FRONTEND_PORT" ]; then
    FRONTEND_PORT=$(find_free_port)
    export FRONTEND_PORT
    echo "Using random FRONTEND_PORT: $FRONTEND_PORT"
fi

# Run Playwright tests
npx playwright test "$@"

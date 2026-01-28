#!/bin/bash

# Configuration
BACKEND_DIR="../HereCRM"
SCHEMA_FILE="herecrm-pwa-openapi.yaml"
JSON_FILE="herecrm-pwa-openapi.json"
GITHUB_REPO="MRiabov/HereCRM"
BRANCH="main"

echo "🔄 Syncing OpenAPI schema..."

# 1. Try local filesystem (development convenience)
if [ -d "$BACKEND_DIR" ] && [ -f "$BACKEND_DIR/$SCHEMA_FILE" ]; then
    echo "📍 Found local backend at $BACKEND_DIR. Copying schema..."
    cp "$BACKEND_DIR/$SCHEMA_FILE" .
    cp "$BACKEND_DIR/$JSON_FILE" .
    echo "✅ Synced from local filesystem."
    exit 0
fi

# 2. Try GitHub (CI/CD and isolated development)
echo "🌐 Local backend not found. Fetching from GitHub ($GITHUB_REPO)..."

# If token is available in env, use it (for private repos)
AUTH_HEADER=""
if [ -n "$GITHUB_TOKEN" ]; then
    AUTH_HEADER="Authorization: token $GITHUB_TOKEN"
fi

# Download YAML
curl -s -H "$AUTH_HEADER" "https://raw.githubusercontent.com/$GITHUB_REPO/$BRANCH/$SCHEMA_FILE" -o "$SCHEMA_FILE"
# Download JSON
curl -s -H "$AUTH_HEADER" "https://raw.githubusercontent.com/$GITHUB_REPO/$BRANCH/$JSON_FILE" -o "$JSON_FILE"

if [ $? -eq 0 ] && [ -s "$SCHEMA_FILE" ]; then
    echo "✅ Synced from GitHub ($BRANCH branch)."
else
    echo "❌ Failed to fetch schema from GitHub."
    exit 1
fi

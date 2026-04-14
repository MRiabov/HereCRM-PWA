#!/bin/bash
set -e

# Clear existing variables or just force add? 
# The help says --force overrides when it would normally fail.

# Keep this pointed at the deployed backend origin, not the frontend host.
BACKEND_API_URL="${BACKEND_API_URL:-https://backend-production-4f57.up.railway.app/api/v1/pwa}"

VARIABLES=(
    "VITE_CLERK_PUBLISHABLE_KEY=pk_live_Y2xlcmsuaGVyZWNybS5pbyQ"
    "VITE_API_BASE_URL=${BACKEND_API_URL}"
    "VITE_API_URL=${BACKEND_API_URL}"
    "VITE_POSTHOG_KEY=phc_pKk2OTgYbdDGfh9NROlxERLI504ziO55qSSqbGeC8s7"
    "VITE_GEOAPIFY_KEY=fff42fe72c2e4927a29c5f7167edb19d"
    "VITE_ENABLE_MARKETING=False"
    "VITE_ENABLE_QUICKBOOKS=False"
)

for VAR in "${VARIABLES[@]}"; do
    NAME="${VAR%%=*}"
    VALUE="${VAR#*=}"
    echo "Adding $NAME..."
    printf "%s" "$VALUE" | vercel env add "$NAME" production --force --yes
done

echo "Environment variables updated successfully."

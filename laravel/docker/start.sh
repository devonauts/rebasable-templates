#!/bin/sh
# Boot script for Rebasable: derive APP_KEY, cache config, migrate, serve on $PORT.
set -e
cd /app
# Rebasable generates APP_KEY_B64 (32 random bytes, base64); Laravel expects "base64:<key>"
if [ -z "$APP_KEY" ] && [ -n "$APP_KEY_B64" ]; then export APP_KEY="base64:$APP_KEY_B64"; fi
if [ -n "$REBASABLE_EXTERNAL_URL" ] && [ -z "$APP_URL" ]; then export APP_URL="$REBASABLE_EXTERNAL_URL"; fi
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan migrate --force
exec frankenphp php-server --listen ":${PORT:-8080}" --root public/

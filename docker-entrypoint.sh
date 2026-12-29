#!/bin/sh
set -e

export DATABASE_URL=postgresql://${DB_USER}:$(cat /run/secrets/db_password)@${DB_HOST}:5432/${DB_NAME}
export API_KEY=$(cat /run/secrets/pool_site_api_key)

cat > public/config.js << CONF
window.__CONFIG__ = {
  POOL_SERVICE_API_URL: "${POOL_SERVICE_API_URL:-}",
  BASE_DOMAIN: "${BASE_DOMAIN:-chauffagistes-btc.fr}",
};
CONF

echo "Applying migrations..."
until npx prisma migrate deploy; do
  echo "DB pas prête, retry..."
  sleep 2
done

echo "Migrations OK, starting..."
exec node server.js -H 0.0.0.0
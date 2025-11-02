#!/bin/bash
# Simple security checklist for DigitalResource
echo "Checking environment variables..."
vars=(DB_HOST DB_USER DB_PASS DB_NAME JWT_SECRET SENDGRID_API_KEY SENDGRID_USER FRONTEND_URL COOKIE_SECURE)
ok=true
for v in "${vars[@]}"; do
  if [ -z "${!v}" ]; then
    echo "WARNING: $v is not set"
    ok=false
  else
    echo "OK: $v is set"
  fi
done
if [ "$ok" = true ]; then echo "All important env vars set (basic check)."; else echo "Please set missing env vars."; fi
echo "Check backend .env for secrets and secure permissions."
echo "Ensure COOKIE_SECURE=true in production and HTTPS is enabled."

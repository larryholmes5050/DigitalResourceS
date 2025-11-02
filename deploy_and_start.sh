#!/bin/bash
# Deployment helper script for DigitalResource
# Usage: run on your server after uploading project files.
set -e
echo "Importing database schema..."
if [ -z "$DB_NAME" ]; then echo "Please set DB_NAME, DB_USER, DB_PASS or run manually"; else mysql -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" < backend/schema.sql; fi
echo "Installing backend deps..."
cd backend
npm install
echo "Installing frontend deps and building..."
cd ../frontend
npm install
npm run build
echo "Build complete. Start backend with: (recommended: use pm2 or systemd)"
echo "pm2 start backend/server.js --name digitalresource"
echo "Or run: node backend/server.js"

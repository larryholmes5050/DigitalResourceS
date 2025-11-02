# Final Deployment README (Complete Ready Package)

This archive contains your full web application source code plus deployment helpers.
IMPORTANT: This package includes **source code**. You must run `npm install` and `npm run build`
(for the frontend) either locally or on your Truehost server. This environment cannot fetch npm packages.

## What I added
- `backend/utils/db.js` — MySQL pool using environment variables.
- `backend/.env.example` — template for environment variables (do NOT commit real credentials).
- `README_FINAL_DEPLOY.md` — this file with step-by-step instructions.

## Quick checklist (recommended: build locally)

1. On your local machine (Node.js >=18):
   ```bash
   # from project root (where 'frontend' and 'backend' folders live)
   cd frontend
   npm install
   npm run build
   # build output will be placed into backend/public thanks to vite.config.js
   cd ../backend
   npm install
   npm run build   # optional: runs frontend build if configured
   ```
   After this `backend/public` must exist and contain index.html + assets.

2. Create `.env` in backend (do NOT commit). Use values from backend/.env.example:
   - Copy `backend/.env.example` to `backend/.env` and fill values:
     ```env
     DB_HOST=localhost
     DB_USER=your_mysql_user
     DB_PASSWORD=your_mysql_password
     DB_NAME=your_database_name
     JWT_SECRET=choose_a_long_random_value
     FRONTEND_URL=https://yourdomain.com
     COOKIE_SECURE=true
     ```

3. Zip the `backend` folder only (or upload the full project) and upload to Truehost cPanel.

4. On Truehost (cPanel):
   - File Manager → Upload your backend ZIP → Extract to `/home/yourusername/backend`
   - In cPanel: MySQL® Databases → create database + user, grant privileges
   - phpMyAdmin → import `backend/schema.sql` if you have it to create tables
   - Setup Node.js App:
     - Application root: `/home/yourusername/backend`
     - Startup file: `server.js`
     - Node version: 18.x
   - In cPanel Terminal (or SSH) run:
     ```bash
     cd ~/backend
     npm install
     # If frontend not built, also run:
     cd ../frontend
     npm install
     npm run build
     cd ../backend
     npm install
     ```
   - Set environment variables (.env content) in backend folder or via cPanel App manager
   - Start the app from the cPanel Node.js App manager.

5. Enable SSL (AutoSSL) in cPanel and set COOKIE_SECURE=true if using HTTPS.

## Troubleshooting
- If you get errors during `npm install`, paste the error logs here and I will help.
- If the app starts but API calls fail, check `FRONTEND_URL` and CORS config in server.js.
- If DB connection fails, double-check DB credentials and that the DB user has privileges for the database.

## Notes
- NEVER upload real .env with secrets to public locations.
- If Truehost does not allow `npm install` on your plan, build frontend locally and upload `backend/public` with the backend.


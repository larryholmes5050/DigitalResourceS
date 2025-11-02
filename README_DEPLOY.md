
# README_DEPLOY.md

This archive contains your full project plus deployment helpers (package.json, vite.config.js).
IMPORTANT: This environment cannot run `npm install` or fetch packages here. You must run the build step
either on your local machine (with internet) or on the server (Truehost) which supports npm.

## What I changed/added
- backend/package.json (start/dev/build scripts)
- frontend/package.json (Vite + React scripts)
- frontend/vite.config.js (build out to backend/public)
- backend/server.js updated to serve backend/public static files (SPA fallback)

## How to produce the production build (locally or on server)
1. On your local machine (recommended):
   - Ensure Node.js >= 18 is installed.
   - Open terminal in the project's root.
   - Run:
     ```bash
     cd frontend
     npm install
     npm run build
     cd ../backend
     npm install
     npm run build   # optional: runs frontend build if not already
     ```
   - After this, `backend/public/` will contain the built frontend (index.html + assets).

2. Or, on the server (Truehost) via SSH or cPanel Terminal (if npm is available):
   - Upload the full `backend` folder to `/home/yourusername/backend` (use File Manager).
   - In cPanel > Terminal or via SSH:
     ```bash
     cd ~/backend/../frontend
     npm install
     npm run build
     cd ~/backend
     npm install
     npm start
     ```

## Deploying on Truehost (concise)
1. Upload the `backend` folder (it should contain `public/` after build).
2. In cPanel, go to "Setup Node.js App" and create an app pointing to the backend folder, startup file `server.js`.
3. Install dependencies via cPanel Terminal: `cd ~/backend && npm install`
4. Start app from cPanel or run `npm start`.

## Notes
- If Truehost does not allow running `npm install`, build locally and upload the `backend/public` folder together with backend files.
- Ensure environment variables are set (DB, SMTP, COOKIE_SECURE=true, FRONTEND_URL, etc.).


DIGITALRESOURCE - FINAL READY PACKAGE (Option A: Unified Build)

WHAT'S IN THIS ZIP
- backend/ (Node.js server)
  - server.js (startup file)
  - utils/db.js (reads DB credentials from .env)
  - .env.example (template)
  - public/ (contains index.html copied from frontend)
  - schema.sql (if present)
- frontend/ (source; keep this if you need to rebuild locally)
- README_FINAL_UPLOAD_STEPS.md (this file)

IMPORTANT: For security, this ZIP does NOT include a .env with real credentials. You must create the .env in the server's backend folder.
Below is the exact .env content you should create in cPanel File Manager at /home/bccdtarc/backend/.env (copy-paste):

-------------------- BEGIN .env --------------------
PORT=4000
NODE_ENV=production
COOKIE_SECURE=true
FRONTEND_URL=https://yourdomain.com

DB_HOST=localhost
DB_USER=bccdtarc_resourceadmin
DB_PASSWORD=50501010Fift1234
DB_NAME=bccdtarc_digitalresource

JWT_SECRET=choose_a_long_random_secret_here
--------------------- END .env ---------------------

UPLOAD & DEPLOY STEPS (copy-paste friendly)

1) Upload this ZIP to /home/bccdtarc/ via cPanel File Manager and extract it.
2) Ensure /home/bccdtarc/backend/public/index.html exists (it does in this package).
3) In cPanel -> MySQL Databases: create database 'bccdtarc_digitalresource' (if not created) and user 'bccdtarc_resourceadmin' and assign privileges.
4) In cPanel -> phpMyAdmin: import backend/schema.sql if you need to create tables.
5) Create .env inside /home/bccdtarc/backend/ with the exact content above.
6) In cPanel -> Setup Node.js App: Create Application
   - Application root: /home/bccdtarc/backend
   - Startup file: server.js
   - Node version: 18.x or 20.x
7) In Setup Node.js App click "Run NPM Install" (or open Terminal and run 'cd ~/backend && npm install')
8) Start the app via Setup Node.js App or run 'npm start' in Terminal.
9) Enable SSL (AutoSSL) and ensure FRONTEND_URL in .env uses https://

TROUBLESHOOTING: If the site shows an empty page, build the frontend locally:
  cd frontend
  npm install
  npm run build
Then copy the build output into backend/public and restart the Node app.

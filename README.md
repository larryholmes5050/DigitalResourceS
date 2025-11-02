Recreated project root.

Payment features added: company payment account (public display + admin set) and user payout details (create/update). Frontend page: /account


Truehost cPanel Deployment — step-by-step
1. Create a Node.js application in cPanel > Setup Node.js App. Set App root to `backend` and startup file `server.js`.
2. Set Node.js version to 18+.
3. Upload project files via File Manager or Git. Place frontend build in `public_html` or use a subdomain.
4. Create MySQL database and user in cPanel > MySQL Databases. Note DB name, user, and password.
5. Import backend/schema.sql via phpMyAdmin or from terminal: `mysql -u DB_USER -p DB_NAME < backend/schema.sql`.
6. In cPanel Application Manager, set environment variables: DB_HOST, DB_USER, DB_PASS, DB_NAME, JWT_SECRET, SENDGRID_API_KEY, SENDGRID_USER, FRONTEND_URL, COOKIE_SECURE=true
7. Use cPanel Terminal or SSH to `cd backend && npm install` to install dependencies.
8. Restart the Node.js application in cPanel.
9. For frontend: `cd frontend && npm install && npm run build`. Upload `frontend/dist` to `public_html` or your chosen static hosting location. Ensure FRONTEND_URL env matches the deployed frontend URL.
10. Ensure HTTPS is enabled (cPanel AutoSSL) and set COOKIE_SECURE=true in environment variables.


Final integration tasks completed:
- FRONTEND_URL used for CORS configuration in backend/server.js
- Frontend helper apiFetch at frontend/src/api.js (uses VITE_API_BASE_URL)
- deploy_and_start.sh: automates DB import, installs deps, builds frontend
- security_check.sh: basic env var checks
- Use PM2 or systemd to run backend in production and ensure COOKIE_SECURE=true when HTTPS is enabled

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
require('dotenv').config();
app.use(express.json());
app.use(cookieParser());
const COOKIE_SECURE = (process.env.COOKIE_SECURE === 'true'); // set to 'true' in production to enforce secure cookies
const FRONTEND_URL = process.env.FRONTEND_URL || true;
app.use(cors({origin: FRONTEND_URL, credentials:true}));

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const passwordResetRoutes = require('./routes/passwordReset');
const proofsRoutes = require('./routes/proofs');
const payoutRoutes = require('./routes/payout');
const paymentAccountRoutes = require('./routes/paymentAccount');

app.use('/api', authRoutes);
app.use('/api', passwordResetRoutes);
app.use('/api', proofsRoutes);
app.use('/api', paymentAccountRoutes);
app.use('/api', payoutRoutes);
const actionsRoutes = require('./routes/actions');
app.use('/api', actionsRoutes);
app.use('/api', adminRoutes);
const adminExportRoutes = require('./routes/adminExport');
app.use('/api', adminExportRoutes);

// serve uploads statically
app.use('/api/uploads', express.static(__dirname + '/uploads'));

const port = process.env.PORT || 4000;


// --- Static frontend serving (added by deploy helper) ---
const path = require('path');
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).send('API route not found');
  res.sendFile(path.join(publicPath, 'index.html'));
});
// --- end static block ---
app.listen(port, ()=> console.log('Server running on', port));

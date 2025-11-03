const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../utils/db');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Note: configure SMTP using SENDGRID_API_KEY in .env and proper transporter in production
const transporter = nodemailer.createTransport({
  host: process.env.SENDGRID_SMTP_HOST || 'smtp.sendgrid.net',
  port: process.env.SENDGRID_SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SENDGRID_USER || 'apikey',
    pass: process.env.SENDGRID_API_KEY || ''
  }
});

router.post('/request-reset', body('email').isEmail(), async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const { email } = req.body;
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT id,name FROM users WHERE email=?',[email]);
    if(!rows.length) return res.json({ok:true}); // don't reveal
    const user = rows[0];
    const token = crypto.randomBytes(24).toString('hex');
    const expires = new Date(Date.now() + 1000*60*60).toISOString().slice(0,19).replace('T',' ');
    await conn.execute('INSERT INTO password_resets (user_id,token,expires_at) VALUES (?,?,?)',[user.id, token, expires]);
    // send email (simple)
    const resetLink = `${process.env.FRONTEND_URL||'http://localhost:3000'}/reset-password?token=${token}`;
    await transporter.sendMail({
      from: process.env.SENDGRID_USER || 'no-reply@example.com',
      to: email,
      subject: 'Password reset request',
      text: `Hello ${user.name},\n\nReset your password: ${resetLink}\n\nIf you didn't request this, ignore.`
    });
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

router.post('/reset', body('token').notEmpty(), body('password').isLength({min:6}), async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const { token, password } = req.body;
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT * FROM password_resets WHERE token=? AND expires_at > NOW()',[token]);
    if(!rows.length) return res.status(400).json({error:'invalid or expired'});
    const pr = rows[0];
    const bcrypt = require('bcrypt');
    const hashed = await bcrypt.hash(password,10);
    await conn.execute('UPDATE users SET password=? WHERE id=?',[hashed, pr.user_id]);
    await conn.execute('DELETE FROM password_resets WHERE id=?',[pr.id]);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

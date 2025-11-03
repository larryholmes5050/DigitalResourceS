const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { authenticate, requireAdmin } = require('../middleware/auth');

// GET company payment account (public)
router.get('/payment-account', async (req,res)=>{
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT * FROM payment_accounts ORDER BY id DESC LIMIT 1');
    res.json({account: rows[0] || null});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// POST set/update company payment account (admin only)
router.post('/payment-account', authenticate, requireAdmin, async (req,res)=>{
  const {bank_name, account_name, account_number, currency} = req.body;
  const conn = await db.pool.getConnection();
  try{
    await conn.execute('INSERT INTO payment_accounts (bank_name,account_name,account_number,currency) VALUES (?,?,?,?)',[bank_name,account_name,account_number,currency||'NGN']);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

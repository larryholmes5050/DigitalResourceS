const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { authenticate } = require('../middleware/auth');

// GET user's payout details
router.get('/payout-details', authenticate, async (req,res)=>{
  const uid = req.user.id;
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT bank_name,account_name,account_number,swift_code,currency FROM payout_details WHERE user_id=?',[uid]);
    res.json({payout: rows[0] || null});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// POST create/update user's payout details
router.post('/payout-details', authenticate, async (req,res)=>{
  const uid = req.user.id;
  const {bank_name,account_name,account_number,swift_code,currency} = req.body;
  const conn = await db.pool.getConnection();
  try{
    await conn.execute(`INSERT INTO payout_details (user_id,bank_name,account_name,account_number,swift_code,currency) VALUES (?,?,?,?,?,?)
      ON DUPLICATE KEY UPDATE bank_name=VALUES(bank_name), account_name=VALUES(account_name), account_number=VALUES(account_number), swift_code=VALUES(swift_code), currency=VALUES(currency)`,
      [uid,bank_name,account_name,account_number,swift_code,currency||'NGN']);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

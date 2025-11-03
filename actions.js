const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../utils/db');
const { authenticate } = require('../middleware/auth');

router.post('/like', authenticate, body('item').notEmpty(), body('amount').isInt({gt:0}), async (req,res)=>{
  const errors = validationResult(req); if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const {item, amount} = req.body; const uid = req.user.id;
  const conn = await db.pool.getConnection();
  try{
    await conn.execute('INSERT INTO likes (user_id,item,amount,created_at) VALUES (?,?,?,NOW())',[uid,item,amount]);
    await conn.execute('UPDATE users SET balance = balance + ? WHERE id=?',[amount, uid]);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

router.post('/withdraw', authenticate, body('amount').isInt({gt:0}), async (req,res)=>{
  const errors = validationResult(req); if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const {amount} = req.body; const uid = req.user.id;
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT balance FROM users WHERE id=?',[uid]);
    if(!rows.length) return res.status(404).json({error:'no user'});
    const bal = rows[0].balance || 0;
    if(amount > bal) return res.status(400).json({error:'insufficient'});
    await conn.execute('INSERT INTO withdrawals (user_id,amount,status,created_at) VALUES (?,?,?,NOW())',[uid,amount,'pending']);
    await conn.execute('UPDATE users SET balance = balance - ? WHERE id=?',[amount, uid]);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

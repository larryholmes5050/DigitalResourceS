const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Export payouts (withdrawals) as CSV
router.get('/admin/export-payouts', authenticate, requireAdmin, async (req,res)=>{
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT w.id,w.user_id,w.amount,w.status,w.created_at,u.email,u.name, p.bank_name, p.account_name, p.account_number FROM withdrawals w LEFT JOIN users u ON u.id=w.user_id LEFT JOIN payout_details p ON p.user_id=u.id ORDER BY w.created_at DESC');
    // build CSV
    const header = ['id','user_id','name','email','amount','status','created_at','bank_name','account_name','account_number'];
    const lines = [header.join(',')];
    for(const r of rows){
      const line = [r.id, r.user_id, `"${(r.name||'').replace(/"/g,'""')}"`, `"${(r.email||'').replace(/"/g,'""')}"`, r.amount, r.status, r.created_at, `"${(r.bank_name||'').replace(/"/g,'""')}"`, `"${(r.account_name||'').replace(/"/g,'""')}"`, `"${(r.account_number||'').replace(/"/g,'""')}"`].join(',');
      lines.push(line);
    }
    const csv = lines.join('\n');
    res.setHeader('Content-Disposition','attachment; filename=payouts.csv');
    res.setHeader('Content-Type','text/csv');
    res.send(csv);
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

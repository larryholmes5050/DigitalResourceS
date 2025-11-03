

// Admin: list withdrawals (pending)
router.get('/withdrawals', authenticate, requireAdmin, async (req,res)=>{
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT w.id,w.user_id,w.amount,w.status,w.created_at,u.email,u.name FROM withdrawals w LEFT JOIN users u ON u.id=w.user_id WHERE w.status="pending" ORDER BY w.created_at DESC LIMIT 200');
    res.json({withdrawals: rows});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// Admin: approve/reject withdrawal
router.post('/withdrawals/:id/decide', authenticate, requireAdmin, async (req,res)=>{
  const id = req.params.id;
  const {decision} = req.body; // 'approve' or 'reject'
  const conn = await db.pool.getConnection();
  try{
    if(decision === 'approve'){
      await conn.execute('UPDATE withdrawals SET status=? WHERE id=?',['approved', id]);
      // Log admin action
      await conn.execute('INSERT INTO admin_logs (admin_email, action) VALUES (?,?)', [req.user.email, `Approved withdrawal ${id}`]);
      res.json({ok:true});
    } else {
      // refund user balance (if deducted earlier)
      const [rows] = await conn.execute('SELECT user_id, amount FROM withdrawals WHERE id=?',[id]);
      if(rows.length){
        const uid = rows[0].user_id; const amt = rows[0].amount;
        await conn.execute('UPDATE users SET balance = balance + ? WHERE id=?',[amt, uid]);
      }
      await conn.execute('UPDATE withdrawals SET status=? WHERE id=?',['rejected', id]);
      await conn.execute('INSERT INTO admin_logs (admin_email, action) VALUES (?,?)', [req.user.email, `Rejected withdrawal ${id}`]);
      res.json({ok:true});
    }
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// Admin: mark withdrawal as transferred (manual)
router.post('/withdrawals/:id/transfer', authenticate, requireAdmin, async (req,res)=>{
  const id = req.params.id;
  const conn = await db.pool.getConnection();
  try{
    await conn.execute('UPDATE withdrawals SET status=? WHERE id=?',['approved', id]);
    await conn.execute('INSERT INTO admin_logs (admin_email, action) VALUES (?,?)', [req.user.email, `Marked withdrawal ${id} as transferred`]);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

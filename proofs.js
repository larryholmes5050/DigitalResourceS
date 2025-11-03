const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { authenticate, requireAdmin } = require('../middleware/auth');

const uploadDir = path.join(__dirname,'..','uploads','proofs');
if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadDir); },
  filename: function (req, file, cb) { cb(null, Date.now() + '-' + Math.round(Math.random()*1e9) + '-' + file.originalname); }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: function (req, file, cb) {
    const allowed = ['image/jpeg','image/png','image/gif','application/pdf'];
    if(allowed.includes(file.mimetype)) return cb(null, true);
    return cb(new Error('Invalid file type'));
  }
});


// POST upload proof for a payment (authenticated user)
router.post('/upload-proof', authenticate, upload.single('proof'), async (req,res)=>{
  const { related_type, related_id } = req.body; // related_type e.g., 'withdrawal' or 'payment', related_id numeric
  if(!req.file) return res.status(400).json({error:'no file'});
  const conn = await db.pool.getConnection();
  try{
    await conn.execute('INSERT INTO admin_logs (admin_email, action, created_at) VALUES (?,?,NOW())', [req.user.email, `Uploaded proof: ${req.file.filename}`]);
    // store reference in withdrawals table if related to withdrawal
    if(related_type === 'withdrawal' && related_id){
      await conn.execute('UPDATE withdrawals SET status=?, created_at=created_at WHERE id=?', ['pending', related_id]);
      // optionally link file - create a proofs table? For simplicity, insert into a proofs table
      await conn.execute('INSERT INTO proofs (user_id, filename, related_type, related_id, status, created_at) VALUES (?,?,?,?,?,NOW())', [req.user.id, req.file.filename, related_type, related_id, 'pending']);
    } else {
      await conn.execute('INSERT INTO proofs (user_id, filename, related_type, related_id, status, created_at) VALUES (?,?,?,?,?,NOW())', [req.user.id, req.file.filename, related_type||'payment', related_id||0, 'pending']);
    }
    res.json({ok:true, filename: req.file.filename});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// Admin: list proofs
router.get('/proofs', authenticate, requireAdmin, async (req,res)=>{
  const conn = await db.pool.getConnection();
  try{
    const [rows] = await conn.execute('SELECT p.id,p.user_id,p.filename,p.related_type,p.related_id,p.status,p.created_at,u.email,u.name FROM proofs p LEFT JOIN users u ON u.id=p.user_id ORDER BY p.created_at DESC LIMIT 200');
    res.json({proofs: rows});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

// Admin: approve/reject proof
router.post('/proofs/:id/approve', authenticate, requireAdmin, async (req,res)=>{
  const id = req.params.id;
  const {action} = req.body; // 'approve' or 'reject'
  const conn = await db.pool.getConnection();
  try{
    const status = (action === 'approve') ? 'approved' : 'rejected';
    await conn.execute('UPDATE proofs SET status=? WHERE id=?',[status, id]);
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:'db', detail:e.message}); }finally{ conn.release(); }
});

module.exports = router;

const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

exports.addUser = async (req, res) => {
  const { email, password, fullName, role = 'user' } = req.body;
  const tenantId = req.user.tenantId;

  try {
    const countRes = await pool.query(
      'SELECT COUNT(*) FROM users WHERE tenant_id=$1',
      [tenantId]
    );

    const tenantRes = await pool.query(
      'SELECT max_users FROM tenants WHERE id=$1',
      [tenantId]
    );

    if (parseInt(countRes.rows[0].count) >= tenantRes.rows[0].max_users) {
      return res.status(403).json({ success: false, message: 'User limit reached' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const id = uuidv4();

    await pool.query(
      `INSERT INTO users (id, tenant_id, email, password_hash, full_name, role)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [id, tenantId, email, hashed, fullName, role]
    );

    res.status(201).json({
      success: true,
      message: 'User created',
      data: { id, email, fullName, role }
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.listUsers = async (req, res) => {
  const tenantId = req.user.tenantId;

  const result = await pool.query(
    `SELECT id, email, full_name, role, is_active, created_at
     FROM users WHERE tenant_id=$1 ORDER BY created_at DESC`,
    [tenantId]
  );

  res.json({ success: true, data: { users: result.rows } });
};
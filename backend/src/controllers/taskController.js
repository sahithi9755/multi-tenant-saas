const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.createTask = async (req, res) => {
  const { title } = req.body;
  const { projectId } = req.params;

  const projectRes = await pool.query(
    'SELECT tenant_id FROM projects WHERE id=$1',
    [projectId]
  );

  if (!projectRes.rows.length) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  const id = uuidv4();

  await pool.query(
    `INSERT INTO tasks (id, project_id, tenant_id, title, status, priority)
     VALUES ($1,$2,$3,$4,'todo','medium')`,
    [id, projectId, projectRes.rows[0].tenant_id, title]
  );

  res.status(201).json({ success: true, data: { id, title } });
};
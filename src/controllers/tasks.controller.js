const pool = require('../config/db');


const getTasks = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE user_id=$1 ORDER BY column_name, position ASC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Xato', error: err.message });
  }
};


const createTask = async (req, res) => {
  const { title, description, priority, column_name } = req.body;
  try {
    const pos = await pool.query(
      'SELECT COUNT(*) FROM tasks WHERE user_id=$1 AND column_name=$2',
      [req.user.id, column_name || 'tasks']
    );
    const result = await pool.query(
      `INSERT INTO tasks (title, description, priority, column_name, position, user_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [title, description, priority || 'medium', column_name || 'tasks', pos.rows[0].count, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Xato', error: err.message });
  }
};


const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, priority, column_name } = req.body;
  try {
    const result = await pool.query(
      `UPDATE tasks SET title=$1, description=$2, priority=$3, column_name=$4
       WHERE id=$5 AND user_id=$6 RETURNING *`,
      [title, description, priority, column_name, id, req.user.id]
    );
    if (!result.rows.length) return res.status(404).json({ message: 'Task topilmadi' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Xato', error: err.message });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM tasks WHERE id=$1 AND user_id=$2', [id, req.user.id]);
    res.json({ message: 'O\'chirildi' });
  } catch (err) {
    res.status(500).json({ message: 'Xato', error: err.message });
  }
};


const moveTask = async (req, res) => {
  const { id } = req.params;
  const { column_name } = req.body;
  try {
    const result = await pool.query(
      'UPDATE tasks SET column_name=$1 WHERE id=$2 AND user_id=$3 RETURNING *',
      [column_name, id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Xato', error: err.message });
  }
};
module.exports={
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    moveTask
}
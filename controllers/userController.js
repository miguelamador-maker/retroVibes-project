const db = require('../config/db');

const showDashboard = async (req, res) => {
  const [user] = await db.query('SELECT * FROM users WHERE id = ?', [req.session.userId]);
  if (req.session.role === 'admin') {
    return res.render('dashboard/admin', { user: user[0] });
  }
  res.render('dashboard/user', { user: user[0] });
};

const showEditForm = async (req, res) => {
  const [user] = await db.query('SELECT * FROM users WHERE id = ?', [req.session.userId]);
  res.render('users/edit', { user: user[0], layout: false });
};

const updateUser = async (req, res) => {
  const { first_name, last_name, email } = req.body;
  await db.query(
    'UPDATE users SET first_name = ?, last_name = ?, email = ? WHERE id = ?',
    [first_name, last_name, email, req.session.userId]
  );
  res.redirect('/dashboard');
};

module.exports = { showDashboard, showEditForm, updateUser };
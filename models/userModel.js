const db = require('../config/db');
const bcrypt = require('bcrypt');

const createUser = async ({ first_name, last_name, email, password, role = 'user' }) => {
  const hashed = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    `INSERT INTO users (first_name, last_name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)`,
    [first_name, last_name, email, hashed, role]
  );
  return result.insertId;
};

const findByEmail = async (email) => {
  const [rows] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);
  return rows[0];
};

module.exports = { createUser, findByEmail };
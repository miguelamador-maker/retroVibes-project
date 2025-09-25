const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');

const showLogin = (req, res) => res.render('auth/login', { layout: false });
const showRegister = (req, res) => res.render('auth/register', { layout: false });

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findByEmail(email);
  if (!user) return res.send('Usuario no encontrado');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.send('Contraseña incorrecta');

  req.session.userId = user.id;
  req.session.role = user.role;
  res.redirect('/dashboard');
};

const register = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;
  await userModel.createUser({ first_name, last_name, email, password });
  res.redirect('/login');
};

const logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};

module.exports = { showLogin, showRegister, login, register, logout };
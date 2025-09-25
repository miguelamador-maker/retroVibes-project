const isLoggedIn = (req, res, next) => {
  if (req.session.userId) return next();
  res.redirect('/auth/login');
};

const isAdmin = (req, res, next) => {
  if (req.session.role === 'admin') return next();
  res.redirect('/dashboard');
};

module.exports = { isLoggedIn, isAdmin };
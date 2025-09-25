require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const app = express();

// Configuración mejorada
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session con seguridad mejorada
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 horas
  }
}));

app.use(flash());

// Variables globales para vistas
app.use((req, res, next) => {
  res.locals.userId = req.session.userId;
  res.locals.role = req.session.role;
  res.locals.cartCount = req.session.cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  next();
});

// Rutas
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth'));
app.use('/products', require('./routes/products'));
app.use('/users', require('./routes/users'));
app.use('/cart', require('./routes/cart'));

// 404 mejorado
app.use((req, res) => {
  res.status(404).render('404', { 
    title: 'Página No Encontrada',
    message: 'La página que buscas no existe en nuestro universo retro' 
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🕶️ VIBES STORE 80s en http://localhost:${PORT}`));
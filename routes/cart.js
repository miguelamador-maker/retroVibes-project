const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Middleware para carrito
const calculateTotal = (cart) => {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

// Agregar producto con validación
router.post('/add', async (req, res) => {
  const { product_id, quantity } = req.body;
  
  if (!req.session.cart) req.session.cart = [];
  
  try {
    // Verificar stock disponible
    const [product] = await db.query(
      'SELECT stock, price FROM products WHERE id = ?', 
      [product_id]
    );
    
    if (!product[0]) return res.status(404).json({ error: 'Producto no encontrado' });
    
    const requestedQty = parseInt(quantity);
    const currentQty = req.session.cart.find(item => item.id == product_id)?.quantity || 0;
    
    if (product[0].stock < currentQty + requestedQty) {
      return res.status(400).json({ error: 'Stock insuficiente' });
    }
    
    // Actualizar carrito
    const existingItem = req.session.cart.find(item => item.id == product_id);
    
    if (existingItem) {
      existingItem.quantity += requestedQty;
    } else {
      req.session.cart.push({
        id: parseInt(product_id),
        quantity: requestedQty,
        price: product[0].price
      });
    }
    
    res.json({ 
      success: true, 
      cartCount: req.session.cart.reduce((sum, item) => sum + item.quantity, 0)
    });
    
  } catch (error) {
    console.error('Error al agregar al carrito:', error);
    res.status(500).json({ error: 'Error interno' });
  }
});

// Ver carrito con detalles
router.get('/', async (req, res) => {
  if (!req.session.cart || req.session.cart.length === 0) {
    return res.render('cart/index', { 
      cart: [], 
      total: 0,
      title: 'Carrito Vacío',
      layout: false 
    });
  }
  
  try {
    const ids = req.session.cart.map(item => item.id);
    const [products] = await db.query(`
      SELECT p.*, a.name as artist_name 
      FROM products p 
      JOIN artists a ON p.artist_id = a.id 
      WHERE p.id IN (?)
    `, [ids]);
    
    const cart = products.map(product => {
      const item = req.session.cart.find(c => c.id == product.id);
      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    });
    
    const total = calculateTotal(cart);
    
    res.render('cart/index', { 
      cart, 
      total,
      title: 'Mi Carrito',
      layout: false 
    });
    
  } catch (error) {
    console.error('Error al cargar carrito:', error);
    res.status(500).render('error', { message: 'Error al cargar el carrito' });
  }
});

// Actualizar cantidad
router.put('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  
  try {
    const [product] = await db.query('SELECT stock FROM products WHERE id = ?', [id]);
    if (!product[0]) return res.status(404).json({ error: 'Producto no encontrado' });
    
    if (quantity > product[0].stock) {
      return res.status(400).json({ error: 'Stock insuficiente' });
    }
    
    const item = req.session.cart.find(item => item.id == id);
    if (item) {
      item.quantity = parseInt(quantity);
    }
    
    const cart = req.session.cart;
    const total = calculateTotal(cart);
    
    res.json({ 
      success: true, 
      subtotal: item.price * item.quantity,
      total,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

// Eliminar producto
router.delete('/remove/:id', (req, res) => {
  const { id } = req.params;
  req.session.cart = req.session.cart.filter(item => item.id != id);
  
  res.json({ 
    success: true,
    cartCount: req.session.cart.reduce((sum, item) => sum + item.quantity, 0),
    total: calculateTotal(req.session.cart)
  });
});

// Vaciar carrito
router.delete('/clear', (req, res) => {
  req.session.cart = [];
  res.json({ success: true, cartCount: 0, total: 0 });
});

module.exports = router;
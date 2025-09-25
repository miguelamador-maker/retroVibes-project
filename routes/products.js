const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { isAdmin } = require('../middleware/auth');

// IMPORTANTE: Orden correcto - rutas específicas ANTES de parámetros
router.get('/admin', isAdmin, productController.showAdminList);
router.get('/new', isAdmin, productController.showNewForm);
router.post('/new', isAdmin, productController.createProduct);
router.post('/:id/delete', isAdmin, productController.deleteProduct);

// Rutas públicas
router.get('/', productController.showCatalog);
router.get('/:id', productController.showProductDetail);

module.exports = router;
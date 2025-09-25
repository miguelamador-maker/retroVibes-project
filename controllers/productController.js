const db = require('../config/db');
const productModel = require('../models/productModel');

const showCatalog = async (req, res) => {
  const products = await productModel.getAllProducts();
  res.render('catalogo', { products });
};

const showProductDetail = async (req, res) => {
  const product = await productModel.getProductById(req.params.id);
  if (!product) return res.status(404).render('404', { layout: false });
  res.render('products/detalle', { product, layout: false });
};

const showNewForm = (req, res) => {
  res.render('products/new', { layout: false });
};

const createProduct = async (req, res) => {
  const { title, artist_id, category_id, release_year, format, price, stock, image_url } = req.body;
  await db.query(
    `INSERT INTO products (title, artist_id, category_id, release_year, format, price, stock, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, artist_id, category_id, release_year, format, price, stock, image_url]
  );
  res.redirect('/products/admin');
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM tracks WHERE product_id = ?', [id]);
  await db.query('DELETE FROM products WHERE id = ?', [id]);
  res.redirect('/products/admin');
};

const showAdminList = async (req, res) => {
  const [products] = await db.query(`
    SELECT p.*, a.name AS artist_name
    FROM products p
    JOIN artists a ON p.artist_id = a.id
  `);
  res.render('products/admin_list', { products });
};

module.exports = {
  showCatalog,
  showProductDetail,
  showNewForm,
  createProduct,
  deleteProduct,
  showAdminList
};
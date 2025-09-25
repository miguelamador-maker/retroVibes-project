const db = require('../config/db');

const getAllProducts = async () => {
  const [rows] = await db.query(`
    SELECT p.*, a.name AS artist_name, c.name AS category_name
    FROM products p
    JOIN artists a ON p.artist_id = a.id
    JOIN categories c ON p.category_id = c.id
  `);
  return rows;
};

const getProductById = async (id) => {
  const [product] = await db.query(`
    SELECT p.*, a.name AS artist_name, c.name AS category_name
    FROM products p
    JOIN artists a ON p.artist_id = a.id
    JOIN categories c ON p.category_id = c.id
    WHERE p.id = ?
  `, [id]);

  const [tracks] = await db.query(`
    SELECT * FROM tracks WHERE product_id = ? ORDER BY track_number
  `, [id]);

  return { ...product[0], tracks };
};

module.exports = { getAllProducts, getProductById };
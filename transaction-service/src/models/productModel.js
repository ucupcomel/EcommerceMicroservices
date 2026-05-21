const pool = require('../config/db');

const ProductModel = {
  create: async (id, name, imageUrl, price, stock) => {
    const [result] = await pool.execute(
      'INSERT INTO products (id, name, image_url, price, stock) VALUES (?, ?, ?, ?, ?)',
      [id, name, imageUrl || null, price || 0, stock || 0]
    );
    return result.insertId;
  },
  findById: async (id) => {
    const [rows] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return rows[0];
  },
  update: async (id, name, imageUrl, price, stock) => {
    const [result] = await pool.execute(
      'UPDATE products SET name = ?, image_url = ?, price = ?, stock = ? WHERE id = ?',
      [name, imageUrl || null, price || 0, stock || 0, id]
    );
    return result.affectedRows;
  },
  updateStock: async (id, stock) => {
    const [result] = await pool.execute(
      'UPDATE products SET stock = ? WHERE id = ?',
      [stock, id]
    );
    return result.affectedRows;
  }
};

module.exports = ProductModel;
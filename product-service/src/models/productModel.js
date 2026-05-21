const pool = require('../config/db');

const ProductModel = {
  create: async (name, description, price, stock, imageUrl) => {
    const [result] = await pool.execute(
      'INSERT INTO products (name, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?)',
      [name, description, price, stock, imageUrl]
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
  update: async (id, name, description, price, stock, imageUrl) => {
    const [existing] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
    if (!existing[0]) return 0;

    const updatedName = name ?? existing[0].name;
    const updatedDesc = description ?? existing[0].description;
    const updatedPrice = price ?? existing[0].price;
    const updatedStock = stock ?? existing[0].stock;
    const updatedImage = imageUrl ?? existing[0].image_url;

    const [result] = await pool.execute(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ? WHERE id = ?',
      [updatedName, updatedDesc, updatedPrice, updatedStock, updatedImage, id]
    );
    return result.affectedRows;
  },
  updateStock: async (id, stock) => {
    const [result] = await pool.execute(
      'UPDATE products SET stock = ? WHERE id = ?',
      [stock, id]
    );
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await pool.execute(
      'DELETE FROM products WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  },
  getAll: async () => {
    const [rows] = await pool.execute('SELECT * FROM products');
    return rows;
  }
};

module.exports = ProductModel;

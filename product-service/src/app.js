require('dotenv').config({ path: __dirname + '/../.env' });
const express = require('express');
const app = express();
const productRoutes = require('./routes/productRoutes');
const ProductModel = require('./models/productModel');
const { listenEvent } = require('./config/queue');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Product Service API');
});

// Listen event update stok dari transaction-service
listenEvent('UPDATE_PRODUCT_STOCK', updateStock);
async function updateStock(data) {
  console.log('UPDATE_PRODUCT_STOCK received:', data);
  await ProductModel.updateStock(data.id, data.stock);
}

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});
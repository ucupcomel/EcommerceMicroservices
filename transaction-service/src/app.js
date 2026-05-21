require('dotenv').config({ path: __dirname + '/../.env' });
const express = require('express');
const app = express();
const transactionRoutes = require('./routes/transactionRoutes');
const CustomerModel = require('./models/customerModel');
const ProductModel = require('./models/productModel');
const { listenEvent } = require('./config/queue');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/transactions', transactionRoutes);

app.get('/', (req, res) => {
  res.send('Transaction Service API');
});

// Listen semua event dari service lain
listenEvent('CREATE_CUSTOMER', createCustomer);
listenEvent('UPDATE_CUSTOMER', updateCustomer);
listenEvent('CREATE_PRODUCT', createProduct);
listenEvent('UPDATE_PRODUCT', updateProduct);

async function createCustomer(data) {
  await CustomerModel.create(data.id, data.name, data.email);
}
async function updateCustomer(data) {
  await CustomerModel.update(data.id, data.name, data.email);
}
async function createProduct(data) {
  console.log('CREATE_PRODUCT received:', data);
  await ProductModel.create(data.id, data.name, data.imageUrl, data.price, data.stock);
}

async function updateProduct(data) {
  console.log('UPDATE_PRODUCT received:', data);
  await ProductModel.update(data.id, data.name, data.imageUrl, data.price, data.stock);
}

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Transaction Service running on port ${PORT}`);
});
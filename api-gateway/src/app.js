require('dotenv').config({ path: __dirname + '/../.env' });
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.get('/', (req, res) => {
  res.send('API Gateway for E-commerce Microservices');
});

app.use('/api/users', createProxyMiddleware({
  target: process.env.USER_SERVICE_URL,
  changeOrigin: true,
  on: {
    proxyReq: (proxyReq, req) => {
      console.log(`[Gateway] ${req.method} ${req.originalUrl}`);
    }
  }
}));

app.use('/api/customers', createProxyMiddleware({
  target: process.env.CUSTOMER_SERVICE_URL,
  changeOrigin: true
}));

app.use('/api/products', createProxyMiddleware({
  target: process.env.PRODUCT_SERVICE_URL,
  changeOrigin: true
}));

app.use('/api/transactions', createProxyMiddleware({
  target: process.env.TRANSACTION_SERVICE_URL,
  changeOrigin: true
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\nAPI Gateway running on port ${PORT}`);
  console.log(`→ Users        : http://localhost:${PORT}/api/users`);
  console.log(`→ Customers    : http://localhost:${PORT}/api/customers`);
  console.log(`→ Products     : http://localhost:${PORT}/api/products`);
  console.log(`→ Transactions : http://localhost:${PORT}/api/transactions\n`);
});
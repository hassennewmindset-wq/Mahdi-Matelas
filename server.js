/**
 * BACKEND ARCHITECTURE REFERENCE
 * 
 * This file demonstrates the Node.js/Express backend required for the project.
 * It includes MongoDB schema definitions and API routes.
 */

/*
// Dependencies: npm install express mongoose cors body-parser dotenv

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

// --- SCHEMAS ---

const ProductSchema = new mongoose.Schema({
  title: {
    fr: { type: String, required: true },
    ar: { type: String, required: true }
  },
  description: {
    fr: String,
    ar: String
  },
  price: { type: Number, required: true },
  imageUrl: String,
  features: {
    fr: [String],
    ar: [String]
  },
  createdAt: { type: Date, default: Date.now }
});

const OrderSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  status: { type: String, default: 'pending' }, // pending, confirmed, delivered
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', ProductSchema);
const Order = mongoose.model('Order', OrderSchema);

// --- ROUTES ---

// 1. Get All Products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Create Product (Admin)
app.post('/api/products', async (req, res) => {
  const product = new Product(req.body);
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. Update Product (Admin)
app.put('/api/products/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. Delete Product (Admin)
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 5. Submit Order
app.post('/api/orders', async (req, res) => {
  // Validate basic fields
  if (!req.body.fullName || !req.body.address || !req.body.phone) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  const order = new Order({
    fullName: req.body.fullName,
    address: req.body.address,
    phone: req.body.phone,
    products: req.body.products
  });

  try {
    const newOrder = await order.save();
    // Here you would integrate SMS notification (e.g. Twilio) to the admin
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
*/
console.log("This file contains the backend reference code in comments.");

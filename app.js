const express = require('express');
const mongoose = require('mongoose');
const Lead = require('./models/Lead');
const Customer = require('./models/Customer');
const Deal = require('./models/Deal');

const app = express();
app.use(express.json());

// Database Connection
mongoose.connect('mongodb://localhost:27017/crm_database')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ Connection Error:', err));

// --- 1. LEADS API ---
app.get('/api/leads', async (req, res) => {
  const data = await Lead.find();
  res.json(data);
});

app.post('/api/leads', async (req, res) => {
  const newData = new Lead(req.body);
  await newData.save();
  res.status(201).json(newData);
});

// --- 2. CUSTOMERS API ---
app.get('/api/customers', async (req, res) => {
  const data = await Customer.find();
  res.json(data);
});

app.post('/api/customers', async (req, res) => {
  const newData = new Customer(req.body);
  await newData.save();
  res.status(201).json(newData);
});

// --- 3. DEALS API ---
app.get('/api/deals', async (req, res) => {
  const data = await Deal.find();
  res.json(data);
});

app.post('/api/deals', async (req, res) => {
  const newData = new Deal(req.body);
  await newData.save();
  res.status(201).json(newData);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
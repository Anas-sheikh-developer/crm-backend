const mongoose = require('mongoose');
const customerSchema = new mongoose.Schema({
  organizationId: mongoose.Schema.Types.ObjectId,
  customerCode: String,
  name: String,
  email: String,
  status: String
}, { timestamps: true });
module.exports = mongoose.model('Customer', customerSchema);